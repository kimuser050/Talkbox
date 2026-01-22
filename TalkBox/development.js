function toggleForm() {
  document.querySelector("main").style.display = "none";
  document.getElementById("writeForm").style.display = "block";
}
// 게시글 등록
function insertBoard() {
    //유저 인풋을 통해 입력받은 데이터들로, vo만들기   
    const title =document.querySelector("input[name=title]").value; //문자열로 저장된다.
    const content =document.querySelector("textarea[name=content]").value;
    const createdAt = new Date();
    const vo = {title,content,createdAt};
    //배열 준비하기 (기존 배열 가져올것, 혹시 기존 배열이 없다면 새로 만들기)
    let arr = JSON.parse(localStorage.getItem("boardVoList")) //문자열로 저장된 bookVoList 를 객체로 변환해준다.
    if(!arr){
         arr=[];
    }
    //배열에 vo추가할 것
    arr.push(vo);

    //form 값리셋
    document.querySelector("form").reset();

    //로컬스토리지에 데이터 배열 채우기
    localStorage.setItem("boardVoList",JSON.stringify(arr) )
    alert("게시글 등록 성공")
  // 글 등록 로직...

  document.getElementById("writeForm").style.display = "none";
  document.querySelector("main").style.display = "block";
}

//게시글 조회
//테이블태그 내부에, 데이터 채워넣기
function f01(){
    //기존 리스트 가져오기
    const boardVoList = JSON.parse(localStorage.getItem("boardVoList"));
    //기존 리스트 없을 때 대비
    if(!boardVoList){
        return;
    }

    // 화면에 보여질 문자열 (tr > td * 3) 준비
    let str = '';
    for(let i = 0; i < boardVoList.length; ++i){
        const vo = boardVoList[i];
        str += `
            <tr>
                <th> <a href="./talkbox_detail.html" onclick="setSelectedBoardNo(${i});">${i}</a> </th>
                <td> ${vo.title} </td>
             
            </tr>
        `;
    }

    //main table tbody 가져오기
    const tbodyTag = document.querySelector("main table tbody");
    tbodyTag.innerHTML = str;

    // td 내용은 데이터로 채워넣기
}
f01();

//상세조회하려는 게시글 번호 기록하기
function setSelectedBoardNo(no){
    localStorage.setItem("selectedBoardNo" , no);
}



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
    location.href = "./board_list.html";
}




