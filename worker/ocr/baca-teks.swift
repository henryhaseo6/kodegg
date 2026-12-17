// OCR teks pada gambar pengumuman resmi (Des 2026) — Apple Vision, hanya jalan
// di macOS (job `ocr-gambar` di runner macOS GitHub, lihat update-codes.yml).
//
//   baca-teks gambar1.png gambar2.jpg …   → satu baris JSON per gambar
//   baca-teks --uji                        → swa-uji: gambar sintetis
//
// Tiap gambar dibaca dalam beberapa VARIAN (asli, 2×, 3×, 2× abu-abu kontras):
// pembaca kode (src/discord-ocr.mjs) hanya menerima kode yang terbaca SAMA di
// semua varian — OCR yang ragu biasanya berubah-ubah antar-varian.
// Keluaran per gambar:
//   { "file", "lebar", "tinggi", "varian": [ { "nama", "baris": [ { "teks", "kotak", "kata": [ { "t", "kotak" } ] } ] } ] }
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

func baca(_ img: CGImage) throws -> [[String: Any]] {
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  req.usesLanguageCorrection = false
  req.recognitionLanguages = ["en-US"]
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
  cetak(["file": f, "lebar": img.width, "tinggi": img.height, "varian": hasil])
}
exit(gagal)
