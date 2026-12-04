# Writes a fake camera video (Y4M) that Edge can use as its camera: a printed page on a desk.
#   frames  0-24  (2.5 s): top-right corner of the page is outside the frame
#   frames 25-34  (1.0 s): whole page visible but moving
#   frames 35-89  (5.5 s): whole page visible and steady (tiny hand tremor)
param([string]$Out = (Join-Path $env:TEMP 'textsnap-page.y4m'))
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System; using System.IO; using System.Drawing; using System.Drawing.Drawing2D; using System.Drawing.Imaging; using System.Drawing.Text;
public static class FakeCam {
  static Bitmap Page(int w, int h, string[] paras) {
    var b = new Bitmap(w, h); using (var g = Graphics.FromImage(b)) {
      g.Clear(Color.FromArgb(236, 233, 226)); g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
      using (var f = new Font("Georgia", 22, GraphicsUnit.Pixel)) {
        float y = 36;
        foreach (var p in paras) {
          var rect = new RectangleF(34, y, w - 68, h - y);
          var size = g.MeasureString(p, f, (int)(w - 68));
          g.DrawString(p, f, Brushes.Black, rect); y += size.Height + 22;
        }
      }
    } return b;
  }
  public static void Write(string path, string[] paras) {
    const int W = 720, H = 960, fps = 10, frames = 90, pw = 460, ph = 620;
    var page = Page(pw, ph, paras);
    double a = 3 * Math.PI / 180, c = Math.Cos(a), s = Math.Sin(a);
    using (var fs = new FileStream(path, FileMode.Create)) {
      var hdr = System.Text.Encoding.ASCII.GetBytes("YUV4MPEG2 W" + W + " H" + H + " F" + fps + ":1 Ip A1:1 C420jpeg\n"); fs.Write(hdr, 0, hdr.Length);
      var Y = new byte[W * H]; var U = new byte[W * H / 4]; var V = new byte[W * H / 4];
      for (int f = 0; f < frames; f++) {
        float ox, oy;
        if (f < 25) { ox = 300; oy = 60; }
        else if (f < 35) { ox = 60 + (f - 25) * 7; oy = 170; }
        else { ox = 130 + (f % 2) * 0.4f; oy = 170; }
        using (var bmp = new Bitmap(W, H, PixelFormat.Format24bppRgb)) {
          using (var g = Graphics.FromImage(bmp)) {
            g.Clear(Color.FromArgb(92, 70, 50));
            var r = new Random(7);
            for (int i = 0; i < 700; i++) using (var br = new SolidBrush(i % 2 == 0 ? Color.FromArgb(74, 56, 38) : Color.FromArgb(110, 86, 62))) g.FillRectangle(br, r.Next(W), r.Next(H), 30, 4);
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.DrawImage(page, new PointF[] { new PointF(ox, oy), new PointF(ox + (float)(pw * c), oy + (float)(pw * s)), new PointF(ox - (float)(ph * s), oy + (float)(ph * c)) });
            using (var sh = new LinearGradientBrush(new Point(0, 0), new Point(W, H), Color.FromArgb(0, 0, 0, 0), Color.FromArgb(90, 0, 0, 0))) g.FillRectangle(sh, 0, 0, W, H);
          }
          var d = bmp.LockBits(new Rectangle(0, 0, W, H), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
          var px = new byte[d.Stride * H]; System.Runtime.InteropServices.Marshal.Copy(d.Scan0, px, 0, px.Length); bmp.UnlockBits(d);
          for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
            int i = y * d.Stride + x * 3; double B = px[i], G = px[i + 1], R = px[i + 2];
            Y[y * W + x] = (byte)Math.Max(0, Math.Min(255, 0.299 * R + 0.587 * G + 0.114 * B));
          }
          for (int y = 0; y < H / 2; y++) for (int x = 0; x < W / 2; x++) {
            double R = 0, G = 0, B = 0;
            for (int k = 0; k < 4; k++) { int i = (y * 2 + k / 2) * d.Stride + (x * 2 + k % 2) * 3; B += px[i]; G += px[i + 1]; R += px[i + 2]; }
            R /= 4; G /= 4; B /= 4;
            U[y * W / 2 + x] = (byte)Math.Max(0, Math.Min(255, -0.169 * R - 0.331 * G + 0.5 * B + 128));
            V[y * W / 2 + x] = (byte)Math.Max(0, Math.Min(255, 0.5 * R - 0.419 * G - 0.081 * B + 128));
          }
        }
        var fr = System.Text.Encoding.ASCII.GetBytes("FRAME\n"); fs.Write(fr, 0, fr.Length);
        fs.Write(Y, 0, Y.Length); fs.Write(U, 0, U.Length); fs.Write(V, 0, V.Length);
      }
    }
  }
}
'@
[FakeCam]::Write($Out, @(
  'The museum opens every morning at nine and closes after sunset. Visitors may borrow a printed guide from the front desk.',
  'Please return the guide before you leave the building. Photography is allowed in most rooms, but flash is not permitted near the older paintings.'
))
Get-Item $Out | Select-Object FullName, Length
