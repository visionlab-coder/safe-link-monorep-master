// KODARI Translation Engine - Construction Site Jargon Translator
// 코다리 엔진: 건설 현장 전문 용어 번역 시스템

// Jargon Dictionary: Korean Construction Slang -> Standard Korean
const koreanJargonToStandard: Record<string, string> = {
  // Concrete & Materials
  '공구리': '콘크리트',
  '구라스': '유리',
  '다루끼': '각재',
  '데마': '거짓말/속임',
  '도기리': '도르래',
  '라스': '철망',
  '망가스': '우비/비옷',
  '멕기': '전선/코드',
  '바라시': '해체/분리',
  '빠대': '퍼티/빠데',
  '삐까': '광폭 테이프',
  '시까': '물끄러미/지켜보기',
  '시루': '실리콘',
  '아게': '거푸집',
  '아꼬': '묶음',
  '야끼': '페인트/도장',
  '오비끼': '옮기기',
  '요비': '여분/예비',
  '쪼가리': '조각/파편',
  '짜부리': '으깨기',
  '쯔메': '메꿈/접합',
  '가꾸목': '각목',
  '가네': '쇠붙이',
  '가라': '임시/가설',
  '고대': '콘센트',
  '기리': '드릴',
  '노가다': '막노동',
  '다이': '받침대',
  '데나오시': '재시공',
  '도비': '바닥',
  '빵꾸': '구멍/누수',
  '세다': '강하다',
  '스라브': '슬래브',
  '시다': '보조/조수',
  '오야': '반장/감독',
  '곰방': '운반/나르기',
  '나라시': '평탄화/고르기',
  '노리': '비탈/경사',
  '단도리': '채비/단속',
  '대모도': '보조공/조수',
  '루베': '세제곱미터(m³)',
  '반생': '굵은 철사',
  '사모래': '시멘트 모르타르',
  '신호수': '신호 담당자',
  '유도원': '차량 유도원',
  '아시바': '비계/발판',
  '야마': '톱니/나사산',
  '우마': '말비계/도배용 발판',
  '입상': '위로 올림/배관',
  '자바라': '접이식/주름',
  '젠다이': '창틀 선반',
  '투바이크기': '2x4 규격 목재',
  '하스리': '콘크리트 깎기/할석',
  '하이바': '안전모',
  '헤베': '제곱미터(m²)',
  '호이스트': '건설용 리프트',
  '후크': '갈고리/훅',
  '히타': '히터/난로',

  // Tools & Equipment
  '함마': '해머/망치',
  '스패나': '스패너',
  '랜치': '렌치',
  '다이스': '탭/다이스',
  '그랜다': '그라인더',
  '사게': '먼지털이',
  
  // Actions
  '붙이다': '부착하다',
  '때리다': '타격하다',
  '까다': '벗기다/박리',
};

// Standard Korean -> Vietnamese dictionary
const koreanToVietnamese: Record<string, string> = {
  '콘크리트': 'bê tông',
  '시멘트': 'xi măng',
  '벽돌': 'gạch',
  '모래': 'cát',
  '자갈': 'sỏi',
  '목재': 'gỗ',
  '유리': 'kính',
  '페인트': 'sơn',
  '사다리': 'cái thang',
  '망치': 'cái búa',
  '드릴': 'máy khoan',
  '톱': 'cái cưa',
  '삽': 'xẻng',
  '철근': 'thép',
  '거푸집': 'ván khuôn',
  '비계': 'giàn giáo',
  '안전모': 'mũ bảo hiểm',
  '안전화': 'giày bảo hộ',
  '안전벨트': 'dây an toàn',
  '하네스': 'dây đai an toàn',
  '장갑': 'găng tay',
  '조끼': 'áo gi lê',
  '안전': 'an toàn',
  '위험': 'nguy hiểm',
  '주의': 'chú ý',
  '금지': 'cấm',
  '착용': 'đeo',
  '필수': 'bắt buộc',
  '확인': 'kiểm tra',
  '점검': 'kiểm tra',
  '보호구': 'đồ bảo hộ',
  '작업': 'làm việc',
  '중지': 'dừng lại',
  '대피': 'sơ tán',
  '크레인': 'cần cẩu',
  '굴삭기': 'máy xúc',
  '지게차': 'xe nâng',
  '펌프카': 'xe bơm bê tông',
  '레미콘': 'xe trộn bê tông',
};

// Korean -> Vietnamese common phrase translations
const phraseTranslations: Record<string, { vi: string; pronunciation: string }> = {
  '안전모 착용하세요': { vi: 'Xin hãy đội mũ bảo hiểm', pronunciation: '씬 하이 도이 무 바오 히엠' },
  '거기 위험합니다': { vi: 'Ở đó nguy hiểm', pronunciation: '어 도 응우이 히엠' },
  '작업 중단': { vi: 'Dừng công việc', pronunciation: '중 công 비엑' },
  '지금 보고하세요': { vi: 'Hãy báo cáo ngay', pronunciation: '하이 바오 까오 응아이' },
  '조심하세요': { vi: 'Hãy cẩn thận', pronunciation: '하이 껀 턴' },
  '여기로 오세요': { vi: 'Hãy đến đây', pronunciation: '하이 덴 다이' },
  '잠깐 기다리세요': { vi: 'Xin chờ một chút', pronunciation: '씬 쩌 못 쭛' },
  '수고하셨습니다': { vi: 'Cảm ơn bạn đã làm việc chăm chỉ', pronunciation: '깜 언 반 다 람 비엑 짬 찌' },
  '콘크리트 타설 시작': { vi: 'Bắt đầu đổ bê tông', pronunciation: '밧 다우 도 베 똥' },
  '안전고리 확인': { vi: 'Kiểm tra móc an toàn', pronunciation: '끼엠 짜 목 안 또안' },
  '빨리빨리': { vi: 'Nhanh lên', pronunciation: '냔 렌' },
  '천천히': { vi: 'Từ từ thôi', pronunciation: '뜨 뜨 토이' },
  '밥 먹으러 갑시다': { vi: 'Đi ăn cơm thôi', pronunciation: '디 안 껌 토이' },
  '물 마셔요': { vi: 'Uống nước đi', pronunciation: '우옹 느억 디' },
  '쉬었다 합시다': { vi: 'Nghỉ giải lao chút đi', pronunciation: '응이 자이 라오 쭛 디' },
  '다쳤어요?': { vi: 'Có bị thương không?', pronunciation: '꼬 비 트엉 콩?' },
  '괜찮아요?': { vi: 'Có sao không?', pronunciation: '꼬 사오 콩?' },
  '위험해! 비켜!': { vi: 'Nguy hiểm! Tránh ra!', pronunciation: '응우이 히엠! 짠 자!' },
};

// Pronunciation dictionary: Vietnamese -> Korean phonetic
const vietnamesePronunciation: Record<string, string> = {
  'xi măng': '씨 망',
  'bê tông': '베 똥',
  'giàn giáo': '잔 자오',
  'an toàn': '안 또안',
  'nguy hiểm': '응우이 히엠',
  'mũ bảo hiểm': '무 바오 히엠',
  'dây an toàn': '자이 안 또안',
  'cần cẩu': '껀 꺼우',
  'dừng lại': '중 라이',
  'sơ tán': '서 딴',
};

export interface TranslationResult {
  original: string;
  originalLang: string;
  translated: string;
  translatedLang: string;
  pronunciation: string;
  jargonFlow?: {
    from: string;
    to: string;
    final?: string;
    isSlang: boolean;
  };
}

// Convert Korean jargon to standard Korean
function convertJargonToStandard(text: string): { converted: string; hasJargon: boolean; jargonFound?: string; standardForm?: string } {
  let converted = text;
  let hasJargon = false;
  let jargonFound = '';
  let standardForm = '';

  for (const [jargon, standard] of Object.entries(koreanJargonToStandard)) {
    if (text.includes(jargon)) {
      converted = converted.replace(new RegExp(jargon, 'g'), standard);
      hasJargon = true;
      jargonFound = jargon;
      standardForm = standard;
      break; // Take first match for jargon flow display
    }
  }

  return { converted, hasJargon, jargonFound, standardForm };
}

// Translate Korean to Vietnamese (simplified word-by-word + phrase matching)
function translateKoreanToVietnamese(text: string): { translated: string; pronunciation: string } {
  // Check phrase translations first
  for (const [korean, { vi, pronunciation }] of Object.entries(phraseTranslations)) {
    if (text.includes(korean)) {
      return { translated: vi, pronunciation };
    }
  }

  // Word-by-word translation (simplified)
  let translated = text;
  for (const [korean, vietnamese] of Object.entries(koreanToVietnamese)) {
    translated = translated.replace(new RegExp(korean, 'g'), vietnamese);
  }

  // Generate pronunciation
  let pronunciation = '';
  for (const [vn, kr] of Object.entries(vietnamesePronunciation)) {
    if (translated.toLowerCase().includes(vn)) {
      pronunciation += kr + ' ';
    }
  }

  return { 
    translated, 
    pronunciation: pronunciation.trim() || generateKoreanPronunciation(translated) 
  };
}

// Generate approximate Korean pronunciation for Vietnamese
function generateKoreanPronunciation(vietnamese: string): string {
  const phonemeMap: Record<string, string> = {
    'a': '아', 'á': '아', 'à': '아', 'ả': '아', 'ã': '아', 'ạ': '아',
    'ă': '애', 'ắ': '액', 'ằ': '앵', 'ẳ': '앵', 'ẵ': '앵', 'ặ': '액',
    'â': '어', 'ấ': '엇', 'ầ': '엉', 'ẩ': '엉', 'ẫ': '엉', 'ậ': '엇',
    'b': '브', 'c': '까', 'ch': '찌', 'd': '드', 'đ': '드',
    'e': '에', 'é': '에', 'è': '에', 'ẻ': '에', 'ẽ': '에', 'ẹ': '엑',
    'ê': '에', 'ế': '엣', 'ề': '엥', 'ể': '엥', 'ễ': '엥', 'ệ': '엣',
    'g': '그', 'gh': '그', 'gi': '지', 'h': '흐',
    'i': '이', 'í': '이', 'ì': '이', 'ỉ': '이', 'ĩ': '이', 'ị': '익',
    'k': '까', 'kh': '카', 'l': '르', 'm': '므', 'n': '느',
    'ng': '응', 'ngh': '응', 'nh': '니',
    'o': '오', 'ó': '옷', 'ò': '옹', 'ỏ': '옹', 'õ': '옹', 'ọ': '옷',
    'ô': '오', 'ố': '옷', 'ồ': '옹', 'ổ': '옹', 'ỗ': '옹', 'ộ': '옷',
    'ơ': '어', 'ớ': '엇', 'ờ': '엉', 'ở': '엉', 'ỡ': '엉', 'ợ': '엇',
    'p': '프', 'ph': '프', 'q': '꾸', 'r': '르', 's': '스',
    't': '뜨', 'th': '트', 'tr': '쯔',
    'u': '우', 'ú': '웃', 'ù': '웅', 'ủ': '웅', 'ũ': '웅', 'ụ': '웃',
    'ư': '으', 'ứ': '읏', 'ừ': '응', 'ử': '응', 'ữ': '응', 'ự': '읏',
    'v': '브', 'x': '스', 'y': '이',
  };

  let result = '';
  const words = vietnamese.toLowerCase().split(' ');
  
  for (const word of words) {
    let wordResult = '';
    let i = 0;
    while (i < word.length) {
      // Try 2-character match first
      if (i < word.length - 1) {
        const twoChar = word.substring(i, i + 2);
        if (phonemeMap[twoChar]) {
          wordResult += phonemeMap[twoChar];
          i += 2;
          continue;
        }
      }
      // Single character match
      const char = word[i];
      wordResult += phonemeMap[char] || char;
      i++;
    }
    result += wordResult + ' ';
  }

  return result.trim();
}

// Main translation function
export function translate(text: string, fromLang: string, toLang: string): TranslationResult {
  if (fromLang === 'ko' && toLang === 'vi') {
    // Korean -> Vietnamese with jargon detection
    const jargonResult = convertJargonToStandard(text);
    const { translated, pronunciation } = translateKoreanToVietnamese(jargonResult.converted);

    return {
      original: text,
      originalLang: 'ko',
      translated,
      translatedLang: 'vi',
      pronunciation,
      jargonFlow: jargonResult.hasJargon ? {
        from: jargonResult.jargonFound!,
        to: jargonResult.standardForm!,
        final: translated,
        isSlang: true
      } : undefined
    };
  }

  if (fromLang === 'vi' && toLang === 'ko') {
    // Vietnamese -> Korean (reverse translation - simplified)
    let koreanText = text;
    for (const [korean, vietnamese] of Object.entries(koreanToVietnamese)) {
      koreanText = koreanText.replace(new RegExp(vietnamese, 'gi'), korean);
    }

    return {
      original: text,
      originalLang: 'vi',
      translated: koreanText,
      translatedLang: 'ko',
      pronunciation: generateKoreanPronunciation(text)
    };
  }

  // Fallback: return as-is
  return {
    original: text,
    originalLang: fromLang,
    translated: text,
    translatedLang: toLang,
    pronunciation: ''
  };
}

// Quick macro translations
export const safetyMacros = [
  { 
    id: 'helmet',
    korean: '안전모 착용하세요',
    vietnamese: 'Xin hãy đội mũ bảo hiểm',
    pronunciation: '씬 하이 도이 무 바오 히엠',
    icon: 'engineering'
  },
  { 
    id: 'danger',
    korean: '거기 위험합니다',
    vietnamese: 'Ở đó nguy hiểm',
    pronunciation: '어 도 응우이 히엠',
    icon: 'warning'
  },
  { 
    id: 'report',
    korean: '지금 보고하세요',
    vietnamese: 'Hãy báo cáo ngay',
    pronunciation: '하이 바오 까오 응아이',
    icon: 'campaign'
  },
  { 
    id: 'stop',
    korean: '작업 중단',
    vietnamese: 'Dừng công việc',
    pronunciation: '중 công 비엑',
    icon: 'pan_tool',
    isDanger: true
  },
  { 
    id: 'careful',
    korean: '조심하세요',
    vietnamese: 'Hãy cẩn thận',
    pronunciation: '하이 껀 턴',
    icon: 'health_and_safety'
  },
  { 
    id: 'come_here',
    korean: '여기로 오세요',
    vietnamese: 'Hãy đến đây',
    pronunciation: '하이 덴 다이',
    icon: 'person_pin_circle'
  },
];

export default translate;
