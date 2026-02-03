'use client'

import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

export default function QRPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        'http://catalogue.local',
        {
          errorCorrectionLevel: 'H',
          type: 'image/jpeg',
          quality: 0.95,
          margin: 3,
          width: 600,
          color: {
            dark: '#000000',
            light: '#f8f6f1',
          },
        },
        (error) => {
          if (error) console.error(error)
        }
      )
    }
  }, [])

  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=900')
    if (printWindow && canvasRef.current) {
      const image = canvasRef.current.toDataURL('image/jpeg')
      printWindow.document.write(`
        <html>
          <head>
            <title>QR Code Catalogue</title>
            <style>
              body { margin: 0; padding: 20px; display: flex; flex-direction: column; align-items: center; font-family: Arial; }
              img { max-width: 400px; border: 2px solid #333; }
              .text { text-align: center; margin-top: 30px; font-size: 18px; font-weight: bold; }
              .subtext { font-size: 14px; color: #666; margin-top: 10px; }
            </style>
          </head>
          <body>
            <img src="${image}" />
            <div class="text">📱 Scannez pour voir le catalogue<br/>Scan to view catalog</div>
            <div class="subtext">أ سح رمز الاستجابة السريعة لعرض الكتالوج</div>
            <div class="subtext" style="margin-top: 40px; font-size: 12px;">Wi-Fi: CATALOGUE-OR</div>
          </body>
        </html>
      `)
      printWindow.document.close()
      setTimeout(() => printWindow.print(), 250)
    }
  }

  const handleDownload = () => {
    if (canvasRef.current) {
      const link = document.createElement('a')
      link.href = canvasRef.current.toDataURL('image/jpeg')
      link.download = 'qr-code-catalogue.jpg'
      link.click()
    }
  }

  return (
    <main className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">📱 QR Code</h1>
          <p className="text-muted-foreground">Catalogue Bijouterie Offline</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center">
          <canvas ref={canvasRef} className="border-2 border-primary rounded-lg" />
        </div>

        <div className="space-y-2 text-center">
          <p className="font-semibold text-foreground">Cible: http://catalogue.local</p>
          <p className="text-sm text-muted-foreground">Wi-Fi: CATALOGUE-OR</p>
        </div>

        <div className="flex gap-3 flex-col sm:flex-row">
          <button
            onClick={handlePrint}
            className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            🖨️ Imprimer / Print
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            ⬇️ Télécharger / Download
          </button>
        </div>

        <div className="bg-muted rounded-lg p-4 space-y-2 text-sm">
          <h3 className="font-bold text-foreground">Instructions:</h3>
          <ol className="space-y-1 text-muted-foreground text-xs list-decimal list-inside">
            <li>Imprimez ce QR code</li>
            <li>Collez-le en vitrine / comptoir / table</li>
            <li>Configurez le Wi-Fi: "CATALOGUE-OR"</li>
            <li>Les clients scannent et accèdent au catalogue</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
