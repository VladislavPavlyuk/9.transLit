
const transliterationMap: Record<string, string> = {
  // Common letters (Russian, Bulgarian, etc.)
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd',
  'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i',
  'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
  'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
  'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch',
  'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '',
  'э': 'e', 'ю': 'yu', 'я': 'ya',
  
  // Ukrainian
  'ґ': 'g', 'є': 'ye', 'і': 'i', 'ї': 'yi',
  
  // Belarusian
  'ў': 'w',
  
  // Macedonian
  'ѓ': 'gj', 'ѕ': 'dz', 'ј': 'j', 'љ': 'lj', 'њ': 'nj', 'ќ': 'kj', 'џ': 'dzh',
  
  // Serbian and Montenegrin
  'ђ': 'dj',
  
  // Kazakh
  'ә': 'a', 'ғ': 'gh', 'қ': 'q', 'ң': 'ng', 'ө': 'o', 'ұ': 'u', 'ү': 'u', 'һ': 'h',
  
  // Tajik
  'ӣ': 'i', 'ӯ': 'u', 'ҳ': 'h', 'ҷ': 'j',
  
  // Chuvash
  'ӑ': 'a', 'ӗ': 'e',
  
  // Yakut
  'ҕ': 'g', 'җ': 'zh', 'ҙ': 'z', 'ҡ': 'q', 'ҥ': 'ng', 'ҫ': 's', 'ҭ': 't',
  
  // Mari
  'ӂ': 'zh', 'ӄ': 'q', 'ӆ': 'l', 'ӈ': 'ng', 'ӊ': 'n', 'ӌ': 'ch', 'ӎ': 'm',
  
  // Komi
  'ӓ': 'a', 'ӕ': 'ae', 'ӛ': 'e', 'ӝ': 'zh', 'ӟ': 'z', 'ӡ': 'dz', 'ӥ': 'i', 'ӧ': 'o',
  'ӫ': 'o', 'ӭ': 'e', 'ӱ': 'u', 'ӳ': 'u', 'ӵ': 'ch', 'ӹ': 'y', 'ӻ': 'h', 'ӽ': 'kh', 'ӿ': 'h',
  
  // Uppercase letters - common
  'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D',
  'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh', 'З': 'Z', 'И': 'I',
  'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N',
  'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T',
  'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch',
  'Ш': 'Sh', 'Щ': 'Shch', 'Ъ': '', 'Ы': 'Y', 'Ь': '',
  'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya',
  
  // Uppercase - Ukrainian
  'Ґ': 'G', 'Є': 'Ye', 'І': 'I', 'Ї': 'Yi',
  
  // Uppercase - Belarusian
  'Ў': 'W',
  
  // Uppercase - Macedonian
  'Ѓ': 'Gj', 'Ѕ': 'Dz', 'Ј': 'J', 'Љ': 'Lj', 'Њ': 'Nj', 'Ќ': 'Kj', 'Џ': 'Dzh',
  
  // Uppercase - Serbian and Montenegrin
  'Ђ': 'Dj',
  
  // Uppercase - Kazakh
  'Ә': 'A', 'Ғ': 'Gh', 'Қ': 'Q', 'Ң': 'Ng', 'Ө': 'O', 'Ұ': 'U', 'Ү': 'U', 'Һ': 'H',
  
  // Uppercase - Tajik
  'Ӣ': 'I', 'Ӯ': 'U', 'Ҳ': 'H', 'Ҷ': 'J',
  
  // Uppercase - Chuvash
  'Ӑ': 'A', 'Ӗ': 'E',
  
  // Uppercase - Yakut
  'Ҕ': 'G', 'Җ': 'Zh', 'Ҙ': 'Z', 'Ҡ': 'Q', 'Ҥ': 'Ng', 'Ҫ': 'S', 'Ҭ': 'T',
  
  // Uppercase - Mari
  'Ӂ': 'Zh',
  'Ӄ': 'Q',
  'Ӆ': 'L',
  'Ӎ': 'Ch',
  
  // Uppercase - Komi
  'Ӓ': 'A', 'Ӕ': 'Ae', 'Ӛ': 'E', 'Ӝ': 'Zh', 'Ӟ': 'Z', 'Ӡ': 'Dz', 'Ӥ': 'I', 'Ӧ': 'O',
  'Ӫ': 'O', 'Ӭ': 'E', 'Ӱ': 'U', 'Ӳ': 'U', 'Ӵ': 'Ch', 'Ӹ': 'Y', 'Ӻ': 'H', 'Ӽ': 'Kh', 'Ӿ': 'H'
};

export const transliterate = (text: string): string => {
  return text
    .split('')
    .map((char) => transliterationMap[char] ?? char)
    .join('');
};
