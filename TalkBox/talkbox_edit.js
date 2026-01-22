//수정하기
//인풋태그의 value 에 게시글 제목 넣기
//텍스트리어 태그의 innerHtml에 게시글 내용 넣기
function setInitialData(){
    //태그 가져오기
    const inputTag = document.querySelector("input[name=title]")
    const textArea = document.querySelector("textarea[name=content]")

    //상세조회한 게시글 번호 이용해서, 게시들vo얻기(1.만들기,2.번호 만들기)
    const voList = JSON.parse(localStorage.getItem("boardVoList"))
    //localhost에서 boardVoList 문자열을 객체로 변환해서 volist에 넣는다
    const selectedNo = localStorage.getItem("selectedBoardNo");
    //localhost의 selectedBoardNo 불러와서(넘버)를 가르키는 함수임 selectedNo에 넣는다.
    const vo = voList[selectedNo]
    //??

    //인풋태그의 value 에 vo의 title 넣기
    inputTag.value = vo.title;    
    //텍스트리어 innerHTML에 vo content 넣기
    textArea.innerHTML= vo.content;
}
setInitialData();


//현재화면의 입력값으로, 로컬스토리지의 내용들을 변경
function editBoard(){
    //현재 입력값 받아오기 (title, content)
    const title = document.querySelector("input[name=title]").value;
    const content = document.querySelector("textarea[name=content]").value;
    console.log();
    
    
    //기존 volist 가져오기
    const voList = JSON.parse(localStorage.getItem("boardVoList"))
    //현재 상세 조회중인 게시글 번호 준비하기
    const no = localStorage.getItem("selectedBoardNo")
    //voList에서 특정인덱스의vo 꺼내온 뒤 수정
    const vo = voList[no];
    vo.title = title;
    vo.content = content;
    

    //로컬스토리지에 set 하기 (voList)
    localStorage.setItem("boardVoList", JSON.stringify(voList));

    alert("수정완료")
    location.href ="./talkbox_detail.html"

}