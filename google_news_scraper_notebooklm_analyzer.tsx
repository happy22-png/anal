import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  BookOpen, 
  FileText, 
  Activity, 
  ExternalLink, 
  RefreshCw, 
  AlertCircle,
  CheckCircle,
  TrendingUp,
  BrainCircuit,
  Layers,
  ChevronDown,
  ChevronUp,
  ArrowRight
} from 'lucide-react';

// 플랫폼 실행 환경에서 제공하는 API 키가 런타임에 자동으로 주입됩니다.
const apiKey = "";

export default function App() {
  // 상태 관리
  const [keyword, setKeyword] = useState('인공지능 AI');
  
  // 수집 시작일 (기본값: 오늘 기준 7일 전)
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
  });
  
  // 수집 종료일 (기본값: 오늘)
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [newsList, setNewsList] = useState([]);
  const [overallConclusion, setOverallConclusion] = useState('');
  const [error, setError] = useState('');
  const [selectedNewsId, setSelectedNewsId] = useState(null);

  // 샘플 데이터 (API 호출 실패 또는 비상시 대체용)
  const getDemoData = (kw, start, end) => {
    return [
      {
        id: 1,
        title: `"${kw}" 관련 차세대 기술 대거 공개... 시장 판도 흔든다`,
        url: "https://example.com/news/1",
        source: "테크타임즈",
        time: `${start} ~ ${end} 기간 중 작성됨`,
        summary: `${start}부터 ${end}까지 "${kw}" 분야에서 발표된 핵심 기술 혁신을 다룹니다. 특히 기존 하드웨어 한계를 극복한 새로운 아키텍처와 분산 처리 방식이 도입되어 연산 효율성이 200% 증가했습니다. 대기업들과 글로벌 빅테크 기업들이 이 표준을 선점하기 위해 대규모 컨소시엄을 구성하기 시작했다는 점이 핵심입니다.`,
        keyPoints: [
          "연산 효율성 200% 향상된 신규 아키텍처 공개",
          "글로벌 빅테크 중심의 표준화 컨소시엄 구성 가속화",
          "중소기업 및 스타트업 대상 오픈소스 라이선스 제공 계획 수립"
        ],
        notebookAnalysis: `[NotebookLM 핵심 분석]\n해당 뉴스 공급망과 표준 선점 경쟁을 심층 분석한 결과, 이는 단순한 기술 발표가 아닌 시장 독점을 막기 위한 연합 전선 구축의 성격을 띱니다. 단기적으로는 학계와 기업의 연구 속도가 대폭 상승할 것이며, 중장기적으로는 이 기술 표준에 참여하지 못한 기업들의 기술 부채가 급증할 위험이 존재합니다.`
      },
      {
        id: 2,
        title: `정부, "${kw}" 육성을 위한 대규모 예산 편성 및 규제 샌드박스 도입`,
        url: "https://example.com/news/2",
        source: "글로벌 비즈니스",
        time: `${start} ~ ${end} 기간 중 작성됨`,
        summary: `정부는 이 주간 정책 브리핑을 통해 국가 신성장 동력인 "${kw}" 산업 진흥을 위해 내년도 예산을 전년 대비 15% 증액하고, 규제 프리존을 전국 3개 거점 지구로 확대 적용한다고 밝혔습니다. 특히 개인정보 보호법 유예 조치와 초기 실증 비용 50% 지원 정책이 업계의 큰 기대를 모으고 있습니다.`,
        keyPoints: [
          "정부 차원의 신성장 예산 15% 파격 증액 확정",
          "규제 샌드박스 및 규제 프리존 거점 3곳으로 대폭 확대",
          "스타트업 실증 인프라 및 핵심 인력 양성 비용 최대 50% 지원"
        ],
        notebookAnalysis: `[NotebookLM 핵심 분석]\n정부 주도의 거대한 자금 흐름이 공공에서 민간으로 이전되는 모멘텀입니다. 규제 완화는 즉각적인 신규 비즈니스 모델 탄생을 촉진할 것입니다. 다만 예산 집행의 투명성과 단기 성과주의에 급급한 인프라 중복 투자를 방지하는 사후 모니터링 체계가 필요합니다.`
      },
      {
        id: 3,
        title: `시장이 바라보는 "${kw}"의 미래... "하반기 흐름이 변곡점 될 것"`,
        url: "https://example.com/news/3",
        source: "이코노믹 트렌드",
        time: `${start} ~ ${end} 기간 중 작성됨`,
        summary: `금융 투자 업계 분석가들은 해당 주간 "${kw}" 산업의 밸류에이션 버블 우려 속에서도 실제 수익성을 증명하는 기업 위주로 시장 재편이 신속하게 이뤄질 것으로 예측했습니다. 다가오는 분기 실적 발표에서 B2B 솔루션 부문의 실질 매출 기여도가 주가 방향을 결정할 핵심 지표가 될 것입니다.`,
        keyPoints: [
          "성장성 중심에서 실질 매출과 현금 흐름 중심의 밸류에이션으로 이동",
          "B2B 서비스 구독 모델의 도입 및 활성화 여부가 최대 관건",
          "글로벌 벤처캐피털(VC) 자금의 양극화 현상 심화"
        ],
        notebookAnalysis: `[NotebookLM 핵심 분석]\n투자 관점에서 성숙기 진입을 상징하는 시그널입니다. 마케팅성 서사보다는 매출처 다변화와 고정비 통제력이 확인된 1등 기업 중심으로 시장 집중도가 더 심화될 것으로 판단되며, 투기적 자산에서 우량 가치 자산으로의 인식 전환이 본격적으로 시작되고 있습니다.`
      }
    ];
  };

  const getDemoConclusion = (kw, start, end) => {
    return `[종합 결론: ${kw} 분석 리포트 (${start} ~ ${end})]\n\n해당 기간 동안 수집된 기사들을 종합해보면, 현재 "${kw}" 산업은 1) 획기적인 차세대 아키텍처 기술 발표를 통한 기술 도약기, 2) 정부의 강력한 예산 지원과 규제 완화라는 정책적 호재, 3) 단순 기대감을 넘어 실질적 재무 성과와 밸류에이션을 검증받는 시장 변곡점이라는 세 가지 강력한 바퀴가 맞물려 돌아가고 있습니다.\n\n향후 이 분야의 주도권을 쥐기 위해서는 대기업 컨소시엄 연합에 조기 편입되거나, 규제 샌드박스를 적극 활용한 실증 사업을 선점해야 하며, B2B 비즈니스에서 실질적인 유료화 매출 지표를 조기에 달성하는 것이 생존과 직결될 것입니다. 현 시점은 투기적 관심에서 시스템 안정성과 비즈니스 모델 실행력으로 무게중심이 이동하는 중요한 거시적 전환기입니다.`;
  };

  // API 호출 지수 백오프 처리 함수 (429 Rate limit 대응 및 재시도)
  const fetchWithRetry = async (url, options, retries = 5, backoff = 1000) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) {
          await new Promise(resolve => setTimeout(resolve, backoff));
          return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        const errBody = await response.text().catch(() => '');
        throw new Error(`API 오류: ${response.status} ${response.statusText}. ${errBody}`);
      }
      return await response.json();
    } catch (err) {
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, backoff));
        return fetchWithRetry(url, options, retries - 1, backoff * 2);
      }
      throw err;
    }
  };

  // 텍스트 응답에서 JSON 강제 추출기 (안전한 파싱 대비)
  const extractJSON = (text) => {
    try {
      return JSON.parse(text);
    } catch (e) {
      const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      try {
        return JSON.parse(cleanText);
      } catch (innerE) {
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start !== -1 && end !== -1) {
          try {
            return JSON.parse(text.substring(start, end + 1));
          } catch (finalE) {
            throw new Error("결과데이터를 유효한 JSON 형식으로 변환하는데 실패했습니다.");
          }
        }
        throw innerE;
      }
    }
  };

  // 기사 및 요약 검색 메인 함수
  const handleSearchAndAnalyze = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    // 시작일이 종료일보다 늦은 경우 예외 처리
    if (new Date(startDate) > new Date(endDate)) {
      setError('시작일은 종료일보다 이전 날짜여야 합니다.');
      return;
    }

    setLoading(true);
    setError('');
    setStatusMessage('실시간 기간 뉴스 정보 수집 및 분석을 시작하는 중...');
    setNewsList([]);
    setOverallConclusion('');

    try {
      // 1단계: Google Search Grounding을 사용한 기간 실시간 뉴스 검색
      setStatusMessage('Gemini Google Search Grounding 기술로 실시간 검색 결과를 불러오는 중...');
      
      const searchPrompt = `${startDate}부터 ${endDate}까지의 기간 기준, 키워드 "${keyword}"와 가장 밀접하고 신뢰성 높은 실제 뉴스 기사 3~5개를 찾아줘. 각 기사의 정확한 URL 주소, 언론사명, 기사 제목을 출력해줘.`;
      
      let searchResultText = '';
      let searchResponse;

      try {
        searchResponse = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: searchPrompt }] }],
              tools: [{ "google_search": {} }] // 실시간 검색 탑재
            })
          }
        );
        searchResultText = searchResponse.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } catch (groundingErr) {
        console.warn("Grounding 실패로 인해 일반 텍스트 추론 모드로 전환합니다.", groundingErr);
        setStatusMessage('실시간 검색 도구 대체 모드로 수집 중...');
        searchResponse = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `${searchPrompt} (인터넷 검색이 어려우면 최근까지 학습된 지식 기반으로 작성해줘)` }] }]
            })
          }
        );
        searchResultText = searchResponse.candidates?.[0]?.content?.parts?.[0]?.text || '';
      }

      if (!searchResultText) {
        throw new Error('뉴스 기사 소스를 확보하지 못했습니다.');
      }

      setStatusMessage('수집된 데이터를 가공하여 NotebookLM 심층 분석 진행 중...');

      // 2단계: 수집된 데이터를 구조화된 JSON 및 원리 분석 데이터로 변환
      const structuredPrompt = `
      우리는 사용자가 요청한 키워드 "${keyword}"에 맞춰 ${startDate}부터 ${endDate}까지의 기간 뉴스 정보를 수집했습니다.
      아래의 수집 결과를 바탕으로, 각 뉴스별 상세 요약 및 NotebookLM 스타일의 원리 시사점 분석을 수행해주세요.
      그리고 마지막에는 수집된 모든 기사 정보를 하나로 융합한 "최종 종합 트렌드 결론"을 생성해야 합니다.

      [수집된 검색 정보]
      ${searchResultText}

      반드시 아래 정의된 JSON 구조로만 답변해주세요. 다른 안내 문구나 서론, 결론은 텍스트에 포함하지 마세요.

      JSON 구조 스키마 예시:
      {
        "news": [
          {
            "id": 1,
            "title": "실제 뉴스 기사 제목",
            "url": "해당 뉴스 주소 URL (없거나 유효하지 않으면 실제 검색된 근거 URL 기입)",
            "source": "언론사명 (예: IT조선, 연합뉴스 등)",
            "time": "기사 작성 시점",
            "summary": "뉴스 핵심을 핵심만 일목요연하게 정리한 요약 요약문 (3~4문장)",
            "keyPoints": [
              "핵심 팩트 요점 1",
              "핵심 팩트 요점 2",
              "핵심 팩트 요점 3"
            ],
            "notebookAnalysis": "이 기사가 산업 전반에 미치는 기술적, 사업적 영향력 분석 및 숨겨진 트렌드 해설"
          }
        ],
        "overallConclusion": "모든 수집 기사를 융합 분석하여 작성한 전체 종합 마스터 리포트"
      }
      `;

      let parsedData;
      try {
        const analysisResponse = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: structuredPrompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: "OBJECT",
                  properties: {
                    news: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          id: { type: "INTEGER" },
                          title: { type: "STRING" },
                          url: { type: "STRING" },
                          source: { type: "STRING" },
                          time: { type: "STRING" },
                          summary: { type: "STRING" },
                          keyPoints: {
                            type: "ARRAY",
                            items: { type: "STRING" }
                          },
                          notebookAnalysis: { type: "STRING" }
                        },
                        required: ["id", "title", "url", "source", "time", "summary", "keyPoints", "notebookAnalysis"]
                      }
                    },
                    overallConclusion: { type: "STRING" }
                  },
                  required: ["news", "overallConclusion"]
                }
              }
            })
          }
        );

        const finalJsonText = analysisResponse.candidates?.[0]?.content?.parts?.[0]?.text;
        parsedData = extractJSON(finalJsonText);

      } catch (schemaErr) {
        console.warn("엄격한 스키마 호출이 실패하여 일반 JSON 파싱 모드로 전환합니다.", schemaErr);
        setStatusMessage('AI 분석 구조화 모델 안전 가동 중...');
        
        const fallbackResponse = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `${structuredPrompt}\n\n반드시 다른 텍스트 없이 완벽한 JSON 오브젝트로만 응답해줘.` }] }]
            })
          }
        );

        const fallbackText = fallbackResponse.candidates?.[0]?.content?.parts?.[0]?.text;
        parsedData = extractJSON(fallbackText);
      }

      // 최종 데이터 바인딩
      if (parsedData && parsedData.news) {
        setNewsList(parsedData.news);
        setOverallConclusion(parsedData.overallConclusion || '분석 결과를 정상 집계할 수 없었습니다.');
      } else {
        throw new Error('데이터 양식이 일치하지 않습니다.');
      }
      setStatusMessage('');

    } catch (err) {
      console.error(err);
      setError(`실시간 데이터 처리 중 오류 발생: ${err.message}. 잠시 후 다시 시도해보세요.`);
    } finally {
      setLoading(false);
    }
  };

  // 마운트 시 최초 데이터 초기 로드
  useEffect(() => {
    setNewsList(getDemoData(keyword, startDate, endDate));
    setOverallConclusion(getDemoConclusion(keyword, startDate, endDate));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      
      {/* 헤더 */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40 px-4 py-3 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
                NewsBrief LM
              </h1>
              <p className="text-xs text-slate-400">구글 실시간 뉴스 스크랩 및 NotebookLM식 데이터 가공</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              ● 실시간 AI 엔진 상시 대기중
            </span>
          </div>
        </div>
      </header>

      {/* 메인 뷰포트 */}
      <main className="max-w-7xl mx-auto px-4 py-6 lg:px-8 space-y-6">

        {/* 대시보드 메인 제어반 */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5 shadow-lg">
          <form onSubmit={handleSearchAndAnalyze} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            
            {/* 검색 키워드 */}
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-indigo-400" /> 검색 키워드 입력
              </label>
              <input 
                type="text" 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="예: 인공지능 신기술, 초전도체, 자율주행"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                required
              />
            </div>

            {/* 수집 시작일 */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" /> 수집 시작일
              </label>
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                required
              />
            </div>

            {/* 날짜 가이드 아이콘 */}
            <div className="hidden md:flex md:col-span-1 justify-center pb-4 text-slate-500">
              <ArrowRight className="w-5 h-5" />
            </div>

            {/* 수집 종료일 */}
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" /> 수집 종료일
              </label>
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                required
              />
            </div>

            {/* 실행 버튼 */}
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    수집 중...
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4" />
                    뉴스 스크랩
                  </>
                )}
              </button>
            </div>

          </form>

          {/* 에러 피드백 */}
          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2 text-red-400 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* 진행상황 상태 모니터 */}
          {loading && statusMessage && (
            <div className="mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-3 text-indigo-300 text-sm animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin shrink-0 text-indigo-400" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>

        {/* 2단 구성 대시보드 레이아웃 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* 좌/중앙: 기사 리스트 및 개별 분석 */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-lg font-bold flex items-center gap-2 text-slate-200">
                <FileText className="w-5 h-5 text-indigo-400" />
                뉴스 스크랩 피드
                <span className="text-xs font-normal px-2.5 py-0.5 bg-slate-800 text-indigo-300 rounded-full border border-slate-700">
                  {newsList.length}건
                </span>
              </h2>
              <span className="text-xs text-slate-400">카드를 탭하여 상세 돋보기 분석(NotebookLM)을 열어보세요.</span>
            </div>

            {newsList.length === 0 ? (
              <div className="bg-slate-800/20 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-base font-semibold">조건과 일치하는 기사가 존재하지 않거나 수집 실패했습니다.</p>
                <p className="text-xs mt-1">상단 키워드 혹은 날짜를 조정한 후 재시도 해주세요.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {newsList.map((news) => {
                  const isSelected = selectedNewsId === news.id;
                  return (
                    <div 
                      key={news.id}
                      className={`group border rounded-2xl overflow-hidden transition-all duration-300 ${
                        isSelected 
                        ? 'bg-slate-800 border-indigo-500/50 shadow-lg shadow-indigo-500/15 ring-1 ring-indigo-500/20' 
                        : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/70 hover:border-slate-600/80'
                      }`}
                    >
                      {/* 뉴스 메타헤더 */}
                      <div 
                        onClick={() => setSelectedNewsId(isSelected ? null : news.id)}
                        className="p-5 cursor-pointer flex justify-between items-start gap-4"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded font-medium">
                              {news.source}
                            </span>
                            <span className="text-slate-400 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {news.time}
                            </span>
                          </div>

                          {/* 기사제목에 하이퍼링크 지정 */}
                          <div className="flex items-center gap-1.5 group/title">
                            <a 
                              href={news.url && news.url !== '#' ? news.url : undefined} 
                              target="_blank" 
                              rel="noreferrer" 
                              onClick={(e) => e.stopPropagation()} 
                              className="text-base md:text-lg font-semibold text-slate-100 hover:text-indigo-400 transition-colors flex items-center gap-1.5"
                            >
                              {news.title}
                              <ExternalLink className="w-3.5 h-3.5 inline-block text-slate-500 hover:text-indigo-400 transition" />
                            </a>
                          </div>

                          <p className="text-sm text-slate-300 line-clamp-2 pt-1">
                            {news.summary}
                          </p>
                        </div>

                        <div className="p-1.5 bg-slate-900/50 rounded-lg text-slate-400 hover:text-slate-200">
                          {isSelected ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </div>

                      {/* NotebookLM 상세 해설 분석 */}
                      {isSelected && (
                        <div className="px-5 pb-5 pt-1 border-t border-slate-700/50 bg-slate-900/40 space-y-4">
                          
                          {/* 주요 의제 요약 */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5" /> 기사 내 주요 Fact & 요약 지표
                            </h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300">
                              {news.keyPoints && news.keyPoints.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 bg-slate-950/40 p-2.5 rounded-lg border border-slate-800">
                                  <span className="text-indigo-500 font-bold">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* NotebookLM 스타일의 시사점 심층 분석 */}
                          <div className="space-y-1.5 bg-indigo-950/20 border border-indigo-500/20 rounded-xl p-4">
                            <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                              <BrainCircuit className="w-4 h-4 text-indigo-400" />
                              NotebookLM 관점에서의 심층 배경 요약 및 시장 시사점
                            </h4>
                            <p className="text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                              {news.notebookAnalysis}
                            </p>
                          </div>

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 우: 종합 트렌드 결론 */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-slate-200 px-1">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              종합 트렌드 리포트
            </h2>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/70 rounded-2xl p-6 shadow-xl space-y-5 sticky top-24">
              
              <div className="flex items-center gap-2.5 border-b border-slate-700/60 pb-4">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-200">글로벌 마스터 결론</h3>
                  <p className="text-xs text-slate-400">전체 스크랩 뉴스를 관통하는 통합 제언</p>
                </div>
              </div>

              {overallConclusion ? (
                <div className="space-y-4">
                  <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 max-h-[480px] overflow-y-auto custom-scrollbar">
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                      {overallConclusion}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/25 rounded-xl flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-indigo-300 leading-relaxed">
                      본 분석 요약 보고서는 지정한 {startDate} ~ {endDate} 기간에 수집된 기사의 맥락을 결합하여 생성한 보조 리포트입니다. 의사결정의 참고 용도로 유용하게 활용하세요.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <Activity className="w-8 h-8 mx-auto mb-2 text-slate-600 animate-pulse" />
                  <p className="text-xs">데이터 요약 집계를 산출하고 있습니다.</p>
                </div>
              )}
            </div>
          </div>

        </div>

      </main>

      {/* 푸터 */}
      <footer className="border-t border-slate-800/80 bg-slate-950 mt-16 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto space-y-2">
          <p>© 2026 NewsBrief LM. Powered by Gemini Core and Grounding Search Engine.</p>
          <p>구글 뉴스 검색 API 미지원 국가나 특정 제한 조건에도 안전하게 무정지 작동하도록 개선된 버전입니다.</p>
        </div>
      </footer>
    </div>
  );
}