import {
  CLUB_UNIFORM_PALETTES,
  PortraitUniformKey,
  resolveLicensedRealPlayerPhoto,
} from '../data/playerPortraitRegistry';
import { getOrCreateCachedPortrait } from '../storage/portraitCacheStorage';
import { getUlsanOriginPortraitPath } from '../data/ulsanWhalesPortraits';
import { resolveVirtualTeamPortraitUrl } from '../data/virtualForeignTeamPortraits';
import {
  getCustomPatchPortraitsVersion,
  hasActiveCustomPatchPortraits,
  lookupCustomPatchPortraitByKeys,
  lookupCustomPatchPortraitByPath,
  setActiveCustomPatchPortraits,
  subscribeCustomPatchPortraits,
} from '../utils/customPortraitRegistry';
import { resolvePublicAssetUrl } from '../utils/assetUrl';
import { Player } from '../types/kbo';
import { isMilitaryServing } from './militaryEngine';

const PORTRAIT_SCHEMA_VERSION = 'v3_virtual_league';

/** 기본 게임에 번들된 선수 사진(실존 선수·실제 구단 유니폼) 제거 여부 — 2026-12-18 가상 리그 전환 */
const BUNDLED_PORTRAITS_REMOVED = true;
/** 번들 사진 경로 (세이브에 남은 옛 경로는 표시하지 않음) */
const BUNDLED_PORTRAIT_PATH_RE = /\/portraits\//i;

/**
 * 울산 웨일즈 소속·출신 선수 여부 (울산 전용 사진만 사용 · 동명이인 사진 매칭 제외 대상)
 * - 울산 웨일즈에서 시즌 이적·양도로 KBO 구단에 영입된 선수 (kbo-from-ulsan-*)
 * - 신인 드래프트에 참가한 울산 웨일즈 선수가 지명된 경우 (출신 학교/소속 '울산 웨일즈')
 */
export function isUlsanWhalesOriginPlayer(player: Player): boolean {
  if ((player.teamId as string) === '울산') return true;
  if (player.id.startsWith('kbo-from-ulsan-')) return true;
  // 본인 사진이 등록된 실제 지명 선수((실명 삭제): '동산고-메이저리그-울산 웨일즈')는 제외
  return (player.rookieInfo?.school ?? '').startsWith('울산 웨일즈');
}

/** 국가별 가상 외국인·아시아쿼터 프로필 경로 여부 (가상 신인 /portraits/virtual/rookies/ 제외) */
export function isVirtualForeignPortraitUrl(url: string | undefined): boolean {
  if (!url) return false;
  return /\/portraits\/virtual\//i.test(url) && !/\/portraits\/virtual\/rookies\//i.test(url);
}

/**
 * 선수 고유 ID 기반 영구 식별키 (트레이드·FA 이적·시즌 경과와 무관하게 동일 선수 추적)
 */
export function getPlayerPortraitIdentityKey(player: Player): string {
  return player.permanentId || player.kboOfficialId || player.id;
}

/**
 * 현재 소속 구단·군복무·FA·은퇴 상태를 반영한 유니폼/모자 키 산출
 * - 트레이드·FA 이적 시 teamId가 바뀌므로 실루엣 모자와 유니폼이 즉시 새 구단으로 전환됩니다.
 */
export function getPlayerUniformKey(player: Player): PortraitUniformKey {
  if (player.rosterTier === '은퇴') return 'RETIRED';
  if (isMilitaryServing(player.militaryStatus)) return '상무';
  if (player.rosterTier === 'FA' || player.rosterTier === '해외이적' || player.rosterTier === '제외후보') {
    return 'FA';
  }
  return player.teamId;
}

/**
 * 가상 신인 · 가상 외국인 · 생성 선수 여부 판별
 */
export function isVirtualOrGeneratedPlayer(player: Player): boolean {
  if (player.originType === 'virtual') return true;
  if (player.originType === 'real') return false;
  if (player.kboOfficialId || player.v18SourceId) return false;
  if (
    player.id.startsWith('draft-') ||
    player.id.startsWith('ai-for-rep-') ||
    player.id.startsWith('dev-') ||
    player.id.startsWith('custom-') ||
    player.id.startsWith('vfor-') ||
    player.id.startsWith('virt-')
  ) {
    return true;
  }
  return false;
}

function encodeSvgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * 배경 없는 투명 기본 선수 실루엣 SVG (구단 모자·유니폼 자동 반영)
 * - 사진 미등록 실존 선수, 가상 신인, 외국인, 생성 선수 및 로딩 실패 폴백 공용
 * - 배경 박스가 없는 투명 캔버스로 라이트/다크 모드 모두 깔끔하게 표시됩니다.
 */
export function renderPlayerSilhouetteDataUrl(
  uniformKey: PortraitUniformKey,
  uniformNumber?: number
): string {
  const pal = CLUB_UNIFORM_PALETTES[uniformKey] ?? CLUB_UNIFORM_PALETTES.FA;
  const numText = uniformNumber !== undefined ? `#${uniformNumber}` : '';
  const pinstripes = pal.jerseyPinstripe
    ? `<g opacity="0.24" stroke="${pal.jerseyPinstripe}" stroke-width="1.4">
        <line x1="36" y1="142" x2="36" y2="200"/>
        <line x1="50" y1="138" x2="50" y2="200"/>
        <line x1="64" y1="136" x2="64" y2="200"/>
        <line x1="96" y1="136" x2="96" y2="200"/>
        <line x1="110" y1="138" x2="110" y2="200"/>
        <line x1="124" y1="142" x2="124" y2="200"/>
      </g>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" width="160" height="200">
  <defs>
    <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
    <clipPath id="jerseyClip">
      <path d="M12,200 C16,158 38,142 62,137 L98,137 C122,142 144,158 148,200 Z"/>
    </clipPath>
  </defs>
  <!-- Shoulders & Club Jersey (Transparent Background) -->
  <g clip-path="url(#jerseyClip)">
    <path d="M12,200 C16,158 38,142 62,137 L98,137 C122,142 144,158 148,200 Z" fill="${pal.jerseyBase}"/>
    ${pal.jerseyRaglan ? `<path d="M12,200 C16,158 38,142 58,138 L46,200 Z M148,200 C144,158 122,142 102,138 L114,200 Z" fill="${pal.jerseyRaglan}"/>` : ''}
    ${pinstripes}
    <path d="M62,137 L80,158 L98,137 Z" fill="${pal.undershirt}"/>
    <path d="M62,137 L80,158 L98,137" fill="none" stroke="${pal.jerseyPiping}" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="80" y1="158" x2="80" y2="200" stroke="${pal.jerseyPiping}" stroke-width="2.4"/>
  </g>
  <path d="M12,200 C16,158 38,142 62,137 L98,137 C122,142 144,158 148,200" fill="none" stroke="#64748b" stroke-opacity="0.42" stroke-width="1.5"/>
  <!-- Neck & Head Silhouette (Opaque, No Background) -->
  <path d="M67,112 L93,112 L94,139 Q80,149 66,139 Z" fill="#64748b"/>
  <ellipse cx="51" cy="88" rx="4.5" ry="8" fill="#64748b"/>
  <ellipse cx="109" cy="88" rx="4.5" ry="8" fill="#64748b"/>
  <ellipse cx="80" cy="86" rx="28" ry="34" fill="url(#sil)"/>
  <!-- Club Baseball Cap -->
  <path d="M47,70 C47,39 63,31 80,31 C97,31 113,39 113,70 Z" fill="${pal.capCrown}"/>
  <circle cx="80" cy="31" r="2.6" fill="${pal.capBrim}"/>
  <path d="M45,69 Q80,58 115,69 Q80,75 45,69 Z" fill="${pal.capBrim}"/>
  <text x="80" y="55" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="${pal.capLogoColor}" letter-spacing="0.5">${pal.capLogoText}</text>
  ${numText ? `<text x="115" y="176" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12.5" fill="${pal.jerseyPiping}" opacity="0.9">${numText}</text>` : ''}
</svg>`;
  return encodeSvgDataUrl(svg);
}

/** Deterministic original illustrated face for fictional players. */
function renderGeneratedPlayerFace(player: Player, uniformKey: PortraitUniformKey): string {
  let h = 2166136261;
  for (const ch of getPlayerPortraitIdentityKey(player)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const pick = <T,>(items: readonly T[], shift: number): T => items[(h >>> shift) % items.length]!;
  const pal = CLUB_UNIFORM_PALETTES[uniformKey] ?? CLUB_UNIFORM_PALETTES.FA;
  const skin = pick(['#e7ba91','#dca77d','#c9936c','#b47c55','#9b6749','#77503c'], 0);
  const shade = pick(['#a86e50','#925f43','#805036','#70432e'], 4);
  const hair = pick(['#171619','#292322','#352822','#4a3024'], 9);
  const width = 26 + ((h >>> 12) % 8);
  const eye = 12 + ((h >>> 16) % 5);
  const brow = 2 + ((h >>> 20) % 3);
  const mouth = 7 + ((h >>> 23) % 6);
  const facialHair = ((h >>> 27) % 4) === 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" width="160" height="200">
    <defs><linearGradient id="face" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${skin}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs>
    <path d="M10 200 Q18 151 62 138 H98 Q142 151 150 200Z" fill="${pal.jerseyBase}" stroke="${pal.jerseyPiping}" stroke-width="2"/>
    <path d="M64 121 H96 L99 141 80 155 61 141Z" fill="${shade}"/>
    <path d="M60 141 80 158 100 141 M80 158 V200" fill="none" stroke="${pal.jerseyPiping}" stroke-width="4"/>
    <ellipse cx="${80-width}" cy="91" rx="6" ry="10" fill="${skin}"/><ellipse cx="${80+width}" cy="91" rx="6" ry="10" fill="${skin}"/>
    <ellipse cx="80" cy="86" rx="${width}" ry="44" fill="url(#face)"/>
    <path d="M${80-width} 79 Q40 32 80 40 Q120 32 ${80+width} 79 L${80+width-4} 68 Q80 49 ${80-width+4} 68Z" fill="${hair}"/>
    <path d="M45 66 Q45 30 80 30 Q115 30 115 66Z" fill="${pal.capCrown}"/>
    <path d="M43 66 Q80 56 117 66 Q80 76 43 66Z" fill="${pal.capBrim}"/>
    <text x="80" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="15" fill="${pal.capLogoColor}">${pal.capLogoText}</text>
    <path d="M${80-eye-7} 81 q7 -${brow} 14 0 M${80+eye-7} 81 q7 -${brow} 14 0" fill="none" stroke="${hair}" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="${80-eye}" cy="88" rx="5.2" ry="2.5" fill="#faf1e8"/><ellipse cx="${80+eye}" cy="88" rx="5.2" ry="2.5" fill="#faf1e8"/>
    <circle cx="${80-eye}" cy="88" r="2" fill="#302720"/><circle cx="${80+eye}" cy="88" r="2" fill="#302720"/>
    <path d="M80 90 l-4 12 q4 3 8 0" fill="none" stroke="${shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${facialHair ? `<path d="M${80-mouth-3} 109 Q80 104 ${80+mouth+3} 109 M72 122 Q80 126 88 122" fill="none" stroke="${hair}" stroke-width="3" opacity=".75"/>` : ''}
    <path d="M${80-mouth} 114 Q80 118 ${80+mouth} 114" fill="none" stroke="#783f39" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M56 180 H70 M90 180 H104" stroke="${pal.jerseyPiping}" stroke-width="2" opacity=".55"/>
  </svg>`;
  return encodeSvgDataUrl(svg);
}

export interface ResolvedPlayerPortrait {
  src: string;
  fallbackSilhouetteSrc: string;
  sourceType: 'licensed_real' | 'silhouette';
  uniformKey: PortraitUniformKey;
  cacheKey: string;
  fromCache: boolean;
  badgeLabel: string;
  credit?: string;
  license?: string;
  isTransparent?: boolean;
}

export {
  getCustomPatchPortraitsVersion,
  setActiveCustomPatchPortraits,
  subscribeCustomPatchPortraits,
};

function lookupCustomPatchPortraitUrl(player: Player): string | null {
  if (!hasActiveCustomPatchPortraits()) return null;

  // 1) 명시적 ID / 구단::이름 / 이름 키 최우선
  const directHit = lookupCustomPatchPortraitByKeys([
    player.id,
    player.permanentId,
    player.kboOfficialId,
    player.v18SourceId,
    `${player.teamId}::${player.name}`,
    `name::${player.name}`,
  ]);
  if (directHit) return directHit;

  // 2) 울산 웨일즈 출신 선수 경로 (ulsan/*)
  const ulsanPath = getUlsanOriginPortraitPath(player);
  if (ulsanPath) {
    const ulsanHit = lookupCustomPatchPortraitByPath(ulsanPath);
    if (ulsanHit) return ulsanHit;
  }

  const licensedRaw = resolveLicensedRealPlayerPhoto(player);

  // 3) 구단 합류 가상 외국인·아시아쿼터 선수 경로 (virtual-team/*)
  if (!licensedRaw || isVirtualForeignPortraitUrl(licensedRaw.url)) {
    const teamUrl = resolveVirtualTeamPortraitUrl(player);
    if (teamUrl) {
      const teamHit = lookupCustomPatchPortraitByPath(teamUrl);
      if (teamHit) return teamHit;
    }
  }

  // 4) 번들 프로필 레지스트리 경로 (kbo/* · virtual/rookies/*)
  //    (가상 외국인 국가대표 경로 및 전용 사진 없는 울산 출신 선수의 동명이인 오매칭 차단)
  const licensed =
    licensedRaw && (isVirtualForeignPortraitUrl(licensedRaw.url) || isUlsanWhalesOriginPlayer(player))
      ? null
      : licensedRaw;
  if (licensed) {
    const pathHit = lookupCustomPatchPortraitByPath(licensed.url);
    if (pathHit) return pathHit;
  }

  return null;
}

/**
 * 선수 프로필 이미지 동기 리졸버 (즉시 표시 · 플리커 방지)
 * - 등록된 실제 선수 프로필 사진 또는 국가별 가상 외국인·아시아쿼터 프로필이 있으면 최우선 반환
 * - 그 외 미등록 선수·가상 신인·생성 선수는 배경 없는 구단 유니폼 기본 실루엣 반환
 */
export function resolvePlayerPortraitSync(player: Player): ResolvedPlayerPortrait {
  const identityKey = getPlayerPortraitIdentityKey(player);
  const uniformKey = getPlayerUniformKey(player);
  const fallbackSilhouetteSrc = renderPlayerSilhouetteDataUrl(uniformKey, player.uniformNumber);

  // ZIP 로스터 패치 전용 선수 프로필 사진 우선 확인
  const patchPortraitUrl = lookupCustomPatchPortraitUrl(player);
  if (patchPortraitUrl) {
    return {
      src: patchPortraitUrl,
      fallbackSilhouetteSrc,
      sourceType: 'licensed_real',
      uniformKey,
      cacheKey: `${identityKey}::patch::${patchPortraitUrl.length}`,
      fromCache: true,
      badgeLabel: '커스텀 패치 프로필',
      credit: 'ZIP 로스터 패치 프로필',
      license: 'custom-patch',
      isTransparent: true,
    };
  }

  // 가상 리그 전환: 기본 게임에는 사진 파일을 포함하지 않음 (실존 선수 사진·실제 구단 유니폼 이미지 제거)
  // 사용자 에디터 사진·커스텀 패치 사진(사용자가 직접 가져온 것)만 표시하고 나머지는 가상 실루엣 프로필
  const custom = resolveLicensedRealPlayerPhoto(player);
  if (custom && (custom.license === 'verified-custom' || custom.license === 'custom-patch') && !BUNDLED_PORTRAIT_PATH_RE.test(custom.url)) {
    return {
      src: custom.url,
      fallbackSilhouetteSrc,
      sourceType: 'licensed_real',
      uniformKey,
      cacheKey: `${identityKey}::custom::${custom.url.length}`,
      fromCache: true,
      badgeLabel: custom.license === 'custom-patch' ? '커스텀 패치 프로필' : '사용자 프로필',
      credit: custom.credit,
      license: custom.license,
      isTransparent: custom.isTransparent,
    };
  }
  if (BUNDLED_PORTRAITS_REMOVED && (isVirtualOrGeneratedPlayer(player) || (player.originType !== 'real' && /-신인-|^D\d{4}-/.test(player.id)))) {
    return {
      src: renderGeneratedPlayerFace(player, uniformKey),
      fallbackSilhouetteSrc,
      sourceType: 'licensed_real',
      uniformKey,
      cacheKey: `${identityKey}::generated::${uniformKey}::v1`,
      fromCache: true,
      badgeLabel: '생성 선수 일러스트',
      credit: '자동 생성 일러스트',
      license: 'generated-illustration',
      isTransparent: true,
    };
  }
  if (BUNDLED_PORTRAITS_REMOVED) {
    return {
      src: fallbackSilhouetteSrc,
      fallbackSilhouetteSrc,
      sourceType: 'silhouette',
      uniformKey,
      cacheKey: `sil::${uniformKey}::${player.uniformNumber ?? 'x'}::${PORTRAIT_SCHEMA_VERSION}`,
      fromCache: true,
      badgeLabel: '가상 프로필',
    };
  }

  // 울산 웨일즈 출신 선수: 이적·지명 뒤에도 울산에서 쓰던 본인 사진을 그대로 표시
  const ulsanPath = getUlsanOriginPortraitPath(player);
  if (ulsanPath) {
    return {
      src: resolvePublicAssetUrl(ulsanPath),
      fallbackSilhouetteSrc,
      sourceType: 'licensed_real',
      uniformKey,
      cacheKey: `${identityKey}::ulsan::${ulsanPath}`,
      fromCache: true,
      badgeLabel: ulsanPath.includes('/v_') ? '가상 프로필' : '실제 프로필',
      credit: '울산 웨일즈 시절 프로필',
      license: 'ulsan-whales',
      isTransparent: true,
    };
  }

  const licensedRaw = resolveLicensedRealPlayerPhoto(player);

  // 구단에 합류한 가상 외국인·아시아쿼터 선수: 소속 구단 유니폼 프로필 사진 (국적별 · 구단 내 중복 없음)
  if (!licensedRaw || isVirtualForeignPortraitUrl(licensedRaw.url)) {
    const teamUrl = resolveVirtualTeamPortraitUrl(player);
    if (teamUrl) {
      return {
        src: resolvePublicAssetUrl(teamUrl),
        fallbackSilhouetteSrc,
        sourceType: 'licensed_real',
        uniformKey,
        cacheKey: `${identityKey}::vteam::${teamUrl}`,
        fromCache: true,
        badgeLabel: '가상 프로필',
        credit: '가상 외국인/아시아쿼터 구단 프로필',
        license: 'virtual-team',
        isTransparent: true,
      };
    }
  }
  // 가상 외국인·아시아쿼터 프로필 사진은 표시하지 않고 구단 유니폼 기본 실루엣으로 대체
  // (국가대표 유니폼 이미지 파일은 삭제됨 · 세이브의 licensedPhotoUrl 배정 데이터는 호환용으로 보존 · 가상 신인 프로필은 유지)
  // 울산 전용 사진이 없는 울산 출신 선수(드래프트 지명 포함)는 동명이인 사진 대신 기본 실루엣 표시
  const licensed =
    licensedRaw && (isVirtualForeignPortraitUrl(licensedRaw.url) || isUlsanWhalesOriginPlayer(player))
      ? null
      : licensedRaw;
  if (licensed) {
    const isVirtualPortrait = /\/portraits\/virtual\//i.test(licensed.url);
    const isUserCustom = licensed.license === 'verified-custom' && !isVirtualPortrait;
    return {
      src: licensed.url,
      fallbackSilhouetteSrc,
      sourceType: 'licensed_real',
      uniformKey,
      cacheKey: isUserCustom
        ? `${identityKey}::custom::${licensed.url.length}`
        : `${identityKey}::licensed`,
      fromCache: true,
      badgeLabel: isVirtualPortrait ? '가상 프로필' : isUserCustom ? '사용자 프로필' : '실제 프로필',
      credit: isVirtualPortrait ? '가상 외국인/아시아쿼터 프로필' : licensed.credit,
      license: licensed.license,
      isTransparent: licensed.isTransparent,
    };
  }

  return {
    src: fallbackSilhouetteSrc,
    fallbackSilhouetteSrc,
    sourceType: 'silhouette',
    uniformKey,
    cacheKey: `sil::${uniformKey}::${player.uniformNumber ?? 'x'}::${PORTRAIT_SCHEMA_VERSION}`,
    fromCache: true,
    badgeLabel: CLUB_UNIFORM_PALETTES[uniformKey]?.key === 'FA' ? 'FA 실루엣' : '기본 실루엣',
  };
}

/**
 * 선수 프로필 이미지 통합 비동기 리졸버 (호환 API 유지 · 캐싱 지원)
 */
export async function resolvePlayerPortraitAsync(
  player: Player,
  _season?: number
): Promise<ResolvedPlayerPortrait> {
  const syncResult = resolvePlayerPortraitSync(player);
  if (syncResult.sourceType === 'licensed_real') {
    return syncResult;
  }

  const { dataUrl, fromCache } = await getOrCreateCachedPortrait(
    syncResult.cacheKey,
    () => syncResult.fallbackSilhouetteSrc
  );
  return {
    ...syncResult,
    src: dataUrl,
    fromCache,
  };
}
