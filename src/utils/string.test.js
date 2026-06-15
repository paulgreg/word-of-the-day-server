import { convertToHexEscapedString } from './string'
describe('words', () => {
    describe('convertToHexEscapedString', () => {
        test('should preserve ASCII characters unchanged', () =>
            expect(convertToHexEscapedString('hello')).toEqual('hello'))

        test('should preserve already converted hex escapes', () =>
            expect(convertToHexEscapedString(String.raw`hello\xf5world`)).toEqual(String.raw`hello\xf5world`))

        test('should convert french accented characters', () =>
            expect(convertToHexEscapedString('ébène')).toEqual(String.raw`\xe9b\xe8ne`))

        test('should convert ñ', () => expect(convertToHexEscapedString('añadir')).toEqual(String.raw`a\xf1adir`))

        test('should convert ô', () => expect(convertToHexEscapedString('côté')).toEqual(String.raw`c\xf4t\xe9`))

        test('should convert ü', () => expect(convertToHexEscapedString('müller')).toEqual(String.raw`m\xfcller`))

        test('should convert ō', () => expect(convertToHexEscapedString('rōto')).toEqual(String.raw`r\xf5to`))

        test('should convert ō to o with macron', () =>
            expect(convertToHexEscapedString('rōto')).toEqual(String.raw`r\xf5to`))

        test('should convert ā to a with macron', () =>
            expect(convertToHexEscapedString('kā')).toEqual(String.raw`k\xe3`))

        test('should convert ē to e with macron', () => expect(convertToHexEscapedString('vē')).toEqual(String.raw`ve`))

        test('should convert ī to i with macron', () => expect(convertToHexEscapedString('komedī')).toEqual('komedi'))

        test('should convert ū to u with macron', () => expect(convertToHexEscapedString('gū')).toEqual(String.raw`gu`))

        test('should convert Y with diaeresis to ÿ', () => {
            expect(convertToHexEscapedString('Zÿ')).toEqual(String.raw`Z\xff`)
        })
    })
})
