export class PersonHelper {
  static isEmail(value = '') {
    const result = value.match(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/)
    return result ? value : null
  }

  static isCnpjf(value = '') {
    const result = value.match(/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})$/)
    return result ? value : null
  }

  static isCnpjfValid(value: string) {
    const cnpjf = (value ?? '').replaceAll(/[^0-9]/g, '')
    if (cnpjf.length == 11) {
      return this.isCpfValid(value)
    }
    if (cnpjf.length == 14) {
      return this.isCnpjValid(value)
    }
    return false
  }

  static isCpfValid(value: string) {
    const cnpjf = (value ?? '').replaceAll(/[^0-9]/g, '')

    if (
      !cnpjf ||
      cnpjf.split(``).reduce((acc, val, idx, array) => (idx == 0 ? acc : acc && val == array[idx - 1]), true)
    )
      return false

    if (cnpjf.length == 11) {
      /** Validação 1 */
      let soma = 0

      for (let idx = 0; idx < 9; idx++) soma += parseInt(cnpjf[idx]) * (10 - idx)

      let resto = (soma * 10) % 11

      if (resto >= 10) resto = 0

      if (resto != parseInt(cnpjf[9])) return false

      /** Validação 2 */
      soma = 0

      for (let idx = 0; idx < 10; idx++) soma += parseInt(cnpjf[idx]) * (11 - idx)

      resto = (soma * 10) % 11

      if (resto >= 10) resto = 0

      if (resto != parseInt(cnpjf[10])) return false

      return true
    }

    return false
  }

  static isCnpjValid(value: string) {
    const cnpjf = (value ?? '').replaceAll(/[^0-9]/g, '')

    if (
      !cnpjf ||
      cnpjf.split(``).reduce((acc, val, idx, array) => (idx == 0 ? acc : acc && val == array[idx - 1]), true)
    )
      return false

    if (cnpjf.length == 14) {
      // Valida DVs
      let tamanho = cnpjf.length - 2
      let numeros = cnpjf.substring(0, tamanho)
      const digitos = cnpjf.substring(tamanho)
      let soma = 0
      let pos = tamanho - 7

      for (let i = tamanho; i >= 1; i--) {
        soma += parseInt(numeros[tamanho - i]) * pos--
        if (pos < 2) pos = 9
      }
      let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11)

      if (resultado != parseInt(digitos[0])) return false

      tamanho = tamanho + 1
      numeros = cnpjf.substring(0, tamanho)
      soma = 0
      pos = tamanho - 7

      for (let i = tamanho; i >= 1; i--) {
        soma += parseInt(numeros[tamanho - i]) * pos--
        if (pos < 2) pos = 9
      }

      resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11)

      if (resultado != parseInt(digitos[1])) return false

      return true
    }

    return false
  }
}
