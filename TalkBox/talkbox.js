//게시글 상세 조회
const divArr = document.querySelectorAll("main > div");

const boardVoList = JSON.parse(localStorage.getItem("boardVoList"));
const no = localStorage.getItem("selectedBoardNo");
const vo = boardVoList[no];

// const title = vo.title;
// const content = vo.content;
// const createdAt = vo.createdAt;

const {title, content, createdAt} = vo;

divArr[0].innerHTML = title;
divArr[1].innerHTML = content;
divArr[2].innerHTML = createdAt;

// ================

//게시글 삭제 (로컬스토리지에서 vo 제거)
function deleteBoard(){
    //진짜 삭제할건지 물어보기
    const result = confirm("진짜 삭제 ?");
    if(!result){return;}

    //"제거할 vo 번호" 얻기
    const no = localStorage.getItem("selectedBoardNo");

    //로컬스토리지에서 "voList" 얻기
    const voList = JSON.parse(localStorage.getItem("boardVoList"));

    //voList 에서 특정 인덱스의 요소 제거
    voList.splice(no , 1);

    //정리된 voList를 다시 로컬스토리지에 넣기
    localStorage.setItem("boardVoList" , JSON.stringify(voList));

    //삭제 완료 알람 띄우기
    alert("삭제 완료 !");

    //페이지 이동 (목록조회 페이지로 이동)
    location.href = "development.html";
}

