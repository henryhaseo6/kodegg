// OCR teks pada gambar pengumuman resmi (Des 2026) — Apple Vision, hanya jalan
// di macOS (job `ocr-gambar` di runner macOS GitHub, lihat update-codes.yml).
//
//   baca-teks gambar1.png gambar2.jpg …   → satu baris JSON per gambar
//   baca-teks --uji                        → swa-uji: gambar sintetis
//
// Tiap gambar dibaca dalam beberapa VARIAN (asli, 2×, 3×, 2× abu-abu kontras):
// pembaca kode (src/discord-ocr.mjs) hanya menerima kode yang terbaca SAMA di
// semua varian — OCR yang ragu biasanya berubah-ubah antar-varian.
// Selain itu tiap gambar dibaca dua kali sebagai KALIMAT (`kalimat`, 18 Des 2026):
// semua bahasa yang didukung Vision, dengan koreksi bahasa — untuk label kode, masa
// berlaku, dan kuota ("有効期限", "선착순 1,000명", "Valid until …"), BUKAN untuk kodenya.
// Keluaran per gambar:
//   { "file", "lebar", "tinggi", "varian": [ { "nama", "baris": [ { "teks", "kotak", "kata": [ { "t", "kotak" } ] } ] } ], "kalimat": [ sama ] }
// kotak = [x, y, lebar, tinggi] ternormalisasi 0–1, y dari ATAS gambar.
// Koreksi bahasa DIMATIKAN: kode redeem bukan kata, "koreksi" justru merusaknya.
import AppKit
import CoreImage
import Foundation
import ImageIO
import Vision

func kotak(_ r: CGRect) -> [Double] {
  [Double(r.minX), Double(1 - r.maxY), Double(r.width), Double(r.height)].map { ($0 * 10000).rounded() / 10000 }
}

/// Bahasa `kalimat` yang benar-benar didukung mesin ini (Thai & Vietnam baru di macOS baru).
let bahasaKalimat: [String] = {
  let ingin = ["ja-JP", "ko-KR", "zh-Hant", "zh-Hans", "th-TH", "en-US", "de-DE", "fr-FR", "es-ES", "pt-BR", "it-IT", "ru-RU", "vi-VT", "tr-TR", "id-ID"]
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  let ada = Set((try? req.supportedRecognitionLanguages()) ?? ["en-US"])
  return ingin.filter { ada.contains($0) }
}()

func baca(_ img: CGImage, kalimat: Bool = false) throws -> [[String: Any]] {
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  req.usesLanguageCorrection = kalimat
  req.recognitionLanguages = kalimat ? bahasaKalimat : ["en-US"]
  if kalimat { req.automaticallyDetectsLanguage = true }
  try VNImageRequestHandler(cgImage: img, options: [:]).perform([req])
  var hasil: [[String: Any]] = []
  for o in req.results ?? [] {
    guard let t = o.topCandidates(1).first else { continue }
    var kata: [[String: Any]] = []
    let s = t.string
    var i = s.startIndex
    while i < s.endIndex {
      while i < s.endIndex && s[i].isWhitespace { i = s.index(after: i) }
      guard i < s.endIndex else { break }
      var j = i
      while j < s.endIndex && !s[j].isWhitespace { j = s.index(after: j) }
      if let b = try? t.boundingBox(for: i..<j) {
        kata.append(["t": String(s[i..<j]), "kotak": kotak(b.boundingBox)])
      }
      i = j
    }
    hasil.append(["teks": s, "kotak": kotak(o.boundingBox), "kata": kata])
  }
  return hasil
}

let ci = CIContext()
/// Varian gambar: skala (dibatasi lebar maks 6000 px) dan abu-abu berkontras.
func varian(_ img: CGImage, skala: CGFloat, abu: Bool) -> CGImage? {
  let s = min(skala, 6000 / CGFloat(max(img.width, 1)))
  if s <= 1.01 && !abu { return img }
  var c = CIImage(cgImage: img)
  if s > 1.01 { c = c.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: s, kCIInputAspectRatioKey: 1]) }
  if abu { c = c.applyingFilter("CIColorControls", parameters: [kCIInputSaturationKey: 0, kCIInputContrastKey: 1.6]) }
  return ci.createCGImage(c, from: c.extent)
}

// BACAAN KEDUA: potongan ketat di sekitar tiap kata berbentuk kode, diperbesar (18 Des
// 2026). Di gambar utuh Vision bisa KONSISTEN salah — "7DS8THANNIV" berhuruf Georgia
// terbaca 7DSSTHANNIV di semua varian & revisi — sedangkan potongannya terbaca benar.
// Kode hanya lolos bila kedua cara membaca sepakat (src/discord-ocr.mjs).
func potongan(_ img: CGImage, _ kotakKata: [Double]) -> [String] {
  let W = Double(img.width), H = Double(img.height)
  let (x, y, w, h) = (kotakKata[0] * W, kotakKata[1] * H, kotakKata[2] * W, kotakKata[3] * H)
  let area = CGRect(x: x - h * 0.6, y: y - h * 0.45, width: w + h * 1.2, height: h * 1.9).integral.intersection(CGRect(x: 0, y: 0, width: W, height: H))
  guard h >= 6, !area.isEmpty, let p = img.cropping(to: area) else { return [] }
  let dasar = CIImage(cgImage: p)
  var hasil: [String] = []
  // Tinggi huruf target berbeda-beda: kesalahan yang kebetulan jarang terulang di semuanya.
  for (tinggi, abu, balik) in [(60.0, false, false), (110.0, false, false), (80.0, true, false), (80.0, true, true)] {
    let sk = min(max(tinggi / h, 0.3), 8)
    var c = dasar.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: sk, kCIInputAspectRatioKey: 1])
    if abu { c = c.applyingFilter("CIColorControls", parameters: [kCIInputSaturationKey: 0, kCIInputContrastKey: 1.4]) }
    if balik { c = c.applyingFilter("CIColorInvert") }
    guard let g = ci.createCGImage(c, from: c.extent), let b = try? baca(g) else { continue }
    hasil.append(b.map { $0["teks"] as! String }.joined(separator: " "))
  }
  return hasil
}
/// Kata yang bentuknya mungkin kode: ≥5 huruf/angka, memuat angka, KAPITAL semua, atau huruf campur.
func miripKode(_ t: String) -> Bool {
  let x = t.filter { $0.isLetter || $0.isNumber }
  return x.count >= 5 && x.count <= 30 && x.allSatisfy { $0.isASCII } && (x.contains { $0.isNumber } || x == x.uppercased() || x.dropFirst().contains { $0.isUppercase }) && x.contains { $0.isLetter }
}

func cetak(_ o: [String: Any]) {
  let d = try! JSONSerialization.data(withJSONObject: o, options: [.sortedKeys])
  print(String(data: d, encoding: .utf8)!)
}

// Swa-uji: tulis "CLASSIC [a7g7e7huj3]" dan "A7F3HZIR3Q" berhuruf serif ke
// kanvas, lalu baca. Membuktikan Vision tersedia & akurat di mesin ini.
func swaUji() -> Int32 {
  let w = 1200, h = 400
  guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                            space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return 2 }
  ctx.setFillColor(CGColor(red: 0.12, green: 0.1, blue: 0.3, alpha: 1))
  ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
  NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
  let font = NSFont(name: "Times New Roman Bold", size: 64) ?? NSFont.boldSystemFont(ofSize: 64)
  let warna = NSColor(red: 0.98, green: 0.88, blue: 0.6, alpha: 1)
  NSAttributedString(string: "CLASSIC [a7g7e7huj3]", attributes: [.font: font, .foregroundColor: warna]).draw(at: NSPoint(x: 80, y: 240))
  NSAttributedString(string: "A7F3HZIR3Q", attributes: [.font: font, .foregroundColor: warna]).draw(at: NSPoint(x: 80, y: 80))
  guard let img = ctx.makeImage(), let baris = try? baca(img) else { return 2 }
  let semua = baris.map { $0["teks"] as! String }.joined(separator: " | ")
  print("swa-uji OCR: \(semua)")
  return semua.contains("a7g7e7huj3") && semua.contains("A7F3HZIR3Q") ? 0 : 1
}

let args = Array(CommandLine.arguments.dropFirst())
if args.first == "--uji" { exit(swaUji()) }
var gagal: Int32 = 0
for f in args {
  guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: f) as CFURL, nil),
        let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
    cetak(["file": f, "galat": "gambar tak terbaca"]); gagal = 1; continue
  }
  var hasil: [[String: Any]] = []
  for (nama, skala, abu) in [("asli", 1.0, false), ("2x", 2.0, false), ("3x", 3.0, false), ("2x-abu", 2.0, true)] as [(String, CGFloat, Bool)] {
    guard let v = varian(img, skala: skala, abu: abu) else { continue }
    do { hasil.append(["nama": nama, "baris": try baca(v)]) }
    catch { hasil.append(["nama": nama, "galat": "\(error)"]) }
  }
  var kalimat: [[String: Any]] = []
  for (nama, skala) in [("asli", 1.0), ("2x", 2.0)] as [(String, CGFloat)] {
    guard let v = varian(img, skala: skala, abu: false) else { continue }
    if let b = try? baca(v, kalimat: true) { kalimat.append(["nama": nama, "baris": b]) }
  }
  // Kata mirip kode dari varian mana pun (maks. 24), masing-masing dibaca ulang terpotong.
  var potong: [[String: Any]] = [], sudah = Set<String>()
  for v in hasil {
    for b in (v["baris"] as? [[String: Any]]) ?? [] {
      for k in (b["kata"] as? [[String: Any]]) ?? [] {
        guard let t = k["t"] as? String, let kt = k["kotak"] as? [Double], miripKode(t), potong.count < 24, sudah.insert(t).inserted else { continue }
        potong.append(["t": t, "kotak": kt, "baca": potongan(img, kt)])
      }
    }
  }
  cetak(["file": f, "lebar": img.width, "tinggi": img.height, "varian": hasil, "kalimat": kalimat, "potong": potong])
}
exit(gagal)
