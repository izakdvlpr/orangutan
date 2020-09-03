export default class MiscUtils {
  static reduceString(str: string, maxLength = 20) {
    return `${str.slice(0, maxLength)}${str.length > maxLength ? '...' : ''}`;
  }

  static formatNumberUnit(value: string | number, type: 'encode' | 'decode') {
    const units = [
      'K',
      'M',
      'B',
      'T',
      'AA',
      'AB',
      'AC',
      'AD',
      'AE',
      'AF',
      'AG',
      'AH',
      'AI',
      'AJ',
      'AK',
      'AL',
      'AM',
    ];

    const encode = (number: number | any) => {
      const decimalNumber = number.toExponential().toString();
      const zeros = decimalNumber.substring(
        decimalNumber.lastIndexOf('+') || 0,
        decimalNumber.length,
      );

      const unit = units[~~(zeros / 3) - 1] || '';

      const initialNumber = decimalNumber.substring(
        0,
        decimalNumber.lastIndexOf('e'),
      );

      let finalNumber = initialNumber;

      for (let i = 0; i < zeros - 3 * ~~(zeros / 3); i++) finalNumber += 0;

      finalNumber += unit;

      return finalNumber;
    };

    const decode = (text: string | any) => {
      const initialNumber = text.replace(/[^0-9,.]/g, '');
      const unit = text.replace(/[0-9,.]/g, '').toUpperCase();
      const exp = 1000 ** (units.indexOf(unit) + 1);

      return initialNumber * exp;
    };

    return type ? encode(value) : decode(value);
  }
}
