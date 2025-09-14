export class DateHelper {
  static lessThan(d1: string | Date, d2: string | Date) {
    if (!d1 || !d2) return false

    d1 = new Date(d1)
    d2 = new Date(d2)

    return d2.getTime() - d1.getTime() > 0
  }

  static add(date: Date, qtt: number, type: 'month' | 'day' | 'hour' | 'minute' = 'day') {
    if (!date) return null

    date = new Date(date)

    switch (type) {
      case 'month':
        date.setMonth(date.getMonth() + qtt)
        break
      case 'day':
        date.setDate(date.getDate() + qtt)
        break
      case 'hour':
        date.setHours(date.getHours() + qtt)
        break
      case 'minute':
        date.setMinutes(date.getMinutes() + qtt)
        break
    }

    return date
  }

  static truncate(date: Date) {
    return new Date(date).toJSON().slice(0, 10)
  }

  static adjustDateHours(date: Date, isStart: boolean): Date {
    if (isStart) {
      date.setHours(0, 0, 0, 0)
    } else {
      date.setHours(23, 59, 59, 999)
    }
    return date
  }
  static formatDate(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  static getTimezone() {
    const tz = new Date().getTimezoneOffset()
    return `${tz > 0 ? '-' : '+'}${Math.abs(tz / 60)
      .toString()
      .padStart(2, '0')}:00`
  }
}
