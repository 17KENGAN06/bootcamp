class DateProcessor {
  constructor(date) {
    this.date = new Date(date);
  }

  formatDate(inputDate, includeTime = false, extraOffset = 0, config = {}) {
    const date = new Date(inputDate);

    const dateFormats = {
      iso: 'ISO',
      utc: 'UTC',
      local: 'LOCAL',
    };

    const milisecondsInOnHour = 60 * 60 * 1000;

    if (isNaN(date)) {
      throw new Error('Invalid date');
    }

    const offset = config.offsetHours || 0;
    const format = config.format || 'ISO';

    const resultDate = new Date(date.getTime() + (offset + extraOffset) * milisecondsInOnHour);

    if (includeTime) {
      return `${resultDate.toLocaleDateString()} ${resultDate.toLocaleTimeString()}`;
    }

    switch (format) {
      case dateFormats.iso:
        return resultDate.toISOString();

      case dateFormats.utc:
        return resultDate.toUTCString();

      case dateFormats.local:
        return resultDate.toLocaleString();

      default:
        return resultDate.toString();
    }
  }

  formatDateShort() {
    const d = this.date;
    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  formatDateLong() {
    const d = this.date;
    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();
    return `${day} - ${month} - ${year}`;
  }

  capitalizeDateString(str) {
    if (typeof str !== 'string') return '';
    return str
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }

  isWeekend() {
    const day = this.date.getDay();
    return day === 0 || day === 6;
  }
}

// Магические значения миллисекунд и поясов
// Свитч придуман для строгого сравнения
// лет переменные которые не будут меняться заменил на const
