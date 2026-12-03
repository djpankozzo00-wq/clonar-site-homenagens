const PIX_BEFORE_AMOUNT =
  '00020101021226580014BR.GOV.BCB.PIX0136a18a6815-1ab0-4e94-b20f-55d5fbb3ac9e52040000' + '5303986'
const PIX_AFTER_AMOUNT = '5802BR5918FABRICIO MANTOVANI6008MACAUBAS62070503***6304'

function crc16Ccitt(payload: string) {
  let crc = 0xffff
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function buildPixPayload(amountCents: number) {
  const amount = (amountCents / 100).toFixed(2)
  const payload = `${PIX_BEFORE_AMOUNT}54${String(amount.length).padStart(2, '0')}${amount}${PIX_AFTER_AMOUNT}`
  return payload + crc16Ccitt(payload)
}
