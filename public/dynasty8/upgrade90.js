'use strict';
// Copy only from a stable winter or completed season. A career in the middle
// of a season resumes with the same engine that created its active entries.
function mayCopy90(s){
 return !!(s?.data87&&!s.data90&&s.v===8&&!s.mid86&&!s.pending&&
  (s.phase==='result'||s.phase==='off'&&!s.marketMoves&&!s.receiving?.length))
}
function versionPanel90(){
 if(!S)return '';
 if(S.data90)return S.copied90?muted('9.0 경기 규칙 · '+S.copied90+'시즌부터 적용'):'';
 if(!S.data87)return '';
 if(!mayCopy90(S))return muted('기존 경기 규칙으로 진행 중입니다. 시즌 결산 후 9.0 규칙으로 복사할 수 있습니다.');
 return btn('9.0 경기 규칙으로 사본 만들기','preview90','','faint')
}
function previewCopy90(){
 if(!mayCopy90(S))return;
 const year=S.y+(S.phase==='result'?1:0);
 dlg('9.0 경기 규칙으로 복사','<div class="stack"><h3>'+esc(short(S.team,S.y))+' · '+year+'시즌부터</h3>'+
 '<p>새 슬롯에서 선발 투구 수 관리, 대타와 대수비, 좌우 상대 기록, 선수 기용과 성적 보정을 적용합니다.</p>'+
 '<p>기존 슬롯을 그대로 보관합니다. 완료한 경기와 지명, 계약, 선수 편집, 예산과 FA 규칙은 이어집니다.</p>'+
 muted('원래 커리어는 설정의 커리어 관리에서 다시 열 수 있습니다. 결산 복사는 사본에서 결산을 저장한 뒤 사용할 수 있습니다.')+
 btn('사본으로 계속하기','copy90','','primary')+btn('취소','settings')+'</div>')
}
async function copySeason90(button){
 if(!mayCopy90(S)||button.disabled)return;
 const source=S,prev=slot;
 button.disabled=true;
 let copy;
 try{
  copy=structuredClone(source);
  copy.copied90=source.y+(source.phase==='result'?1:0);
  copy.data90=true;
  S=copy;slot=nextSlot();
  if(!await save())throw Error('copy');
  if(S!==copy)return;
  comparison=[];catalog=[];resetBoard();
  close();render();notify('슬롯 '+slot+'에 9.0 사본을 만들었습니다.')
 }catch{
  if(S===copy){S=source;slot=prev;render()}
  button.disabled=false;
  notify('복사 실패 · 원래 커리어를 유지합니다.')
 }
}
