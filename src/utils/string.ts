// Mapping table for non-Latin-1 characters to closest Latin-1 equivalents
// Latin-1 range: 0x00-0xFF (0-255)
const LATIN1_MAPPING: Record<number, number> = {
    // Latin Extended-A: 0x0100-0x017F
    0x0101: 0xE3,  // ā -> ã (macron to a)
    0x0113: 0x65,  // ē -> e (macron to e)
    0x012B: 0x69,  // ī -> i (macron to i)
    0x014D: 0xF5,  // ō -> õ (macron to tilde)
    0x016B: 0x75,  // ū -> u (macron to u)
    0x016E: 0xF5,  // ǎ -> õ (breve to tilde)
    0x016F: 0xF5,  // ă -> õ (breve to macron)
    // More mappings as needed
}

/*
 * 1. Map non-Latin-1 characters (code > 255) to closest Latin-1 equivalents
 * 2. Keep Latin-1 characters (0x00-0xFF) as-is for hex escaping
 * 3. Handle common mappings like U+014D (ō - diaeresis) → U+00F5 (õ - macron)
 */
export const convertToHexEscapedString = (input: string) => {
    let result = ''

    for (let i = 0; i < input.length; i++) {
        const char = input[i]
        const charCode = input.codePointAt(i)
        if (!charCode) throw new Error('no code point')

        if (charCode > 127) {
            // Check if character is outside Latin-1 range (0x00-0xFF)
            if (charCode > 255) {
                // Map to closest Latin-1 equivalent if available
                if (LATIN1_MAPPING[charCode]) {
                    const mappedCode = LATIN1_MAPPING[charCode]
                    // If mapped to ASCII (≤ 127), output as character; otherwise as hex escape
                    if (mappedCode <= 127) {
                        result += String.fromCodePoint(mappedCode)
                    } else {
                        result += String.raw`\x` + mappedCode.toString(16).padStart(2, '0')
                    }
                } else {
                    // For unmapped characters, skip the accent/diacritic
                    result += char
                }
            } else {
                // Latin-1 character (0x00-0xFF), convert to hex escape
                result += String.raw`\x` + charCode.toString(16).padStart(2, '0')
            }
        } else {
            // ASCII character (0x00-0x7F), add directly
            result += char
        }
    }

    return result
}
