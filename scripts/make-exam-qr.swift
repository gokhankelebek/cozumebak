// QR codes as SVG, drawn by macOS CoreImage (no npm dependency).
// stdin: one "address<TAB>output.svg" per line. Called by make-exam-pdfs.mjs --qr.
import CoreImage
import Foundation

let ctx = CIContext()
while let line = readLine() {
  let p = line.components(separatedBy: "\t")
  guard p.count == 2, let f = CIFilter(name: "CIQRCodeGenerator") else { exit(1) }
  f.setValue(p[0].data(using: .utf8)!, forKey: "inputMessage")
  f.setValue("M", forKey: "inputCorrectionLevel")
  let img = f.outputImage!
  let w = Int(img.extent.width), h = Int(img.extent.height)
  var px = [UInt8](repeating: 0, count: w * h * 4)
  ctx.render(img, toBitmap: &px, rowBytes: w * 4, bounds: img.extent, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
  let q = 3 // extra quiet zone, modules (CoreImage already leaves 1)
  var d = ""
  for y in 0..<h { for x in 0..<w where px[(y * w + x) * 4] < 128 { d += "M\(x + q) \(y + q)h1v1h-1z" } }
  let s = w + 2 * q
  let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(s) \(s)\" shape-rendering=\"crispEdges\"><path fill=\"#fff\" d=\"M0 0h\(s)v\(s)H0z\"/><path d=\"\(d)\"/></svg>\n"
  try! svg.write(toFile: p[1], atomically: true, encoding: .utf8)
}
