const loadData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((resp) => resp.json())
    .then((data) => leasonBtn(data.data));
}

const loadLesson = (id) => {
  spinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((resp) => resp.json())
    .then((json) => lessonData(json.data));
    const btn = document.querySelectorAll("#tabContainer button")
    btn.forEach(x => {
      x.classList.add("btn-outline");
      x.classList.remove("text-white")
    }) ;

    const selectedBtn = document.getElementById(`loadbtn_${id}`);
    selectedBtn.classList.remove("btn-outline");
    selectedBtn.classList.add("text-white");
  
}
const loadSingleData = (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  fetch(url)
    .then((resp) => resp.json())
    .then((single) => singleData(single.data));
}

const spinner = (action) => {
  const spinner = document.getElementById("spinner");
  const tabsItem = document.getElementById("tabsItem");
  if(action === true){
    spinner.classList.remove("hidden")
    tabsItem.classList.add("hidden");
  } else{
    spinner.classList.add("hidden");
    tabsItem.classList.remove("hidden");
  }
}

const leasonBtn = (id) => {
  const tabContainer = document.getElementById("tabContainer");
  tabContainer.innerHTML = " "
  id.forEach(data => {
    const li = document.createElement('li');
    
    li.innerHTML = `
      <button id="loadbtn_${data.level_no}" onClick="loadLesson(${data.level_no})" class="btn btn-info hover:text-white btn-outline text-[16px]">
        <i class="fa-solid fa-book-open"></i> Lesson - ${data.level_no}
      </button>
    `;
    tabContainer.appendChild(li);
  });
}
const openModal = (id) => {
  loadSingleData(id);
  const modal = document.getElementById("modal");
  modal.showModal();
};

const speakWord = (word) => {
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = "en-US";
  speechSynthesis.speak(utter);
};

const lessonData = (data) => {
  console.log(data);
  const tabsItem = document.getElementById("tabsItem");
  tabsItem.innerHTML = ' ';
  
  if(data.length === 0){
    console.log('empty');
    tabsItem.classList.remove("grid", "grid-cols-3", "gap-7");
    tabsItem.innerHTML = `
      <div class="text-center w-full py-6">
        <img class="mx-auto mb-4" src="assets/alert-error.png" alt="">
        <p class="text-lg text-[#79716B] mb-5">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h1 class="text-4xl font-semibold">নেক্সট Lesson এ যান</h1>
      </div>
    `;
    spinner(false);
    
  } else{
    tabsItem.classList.add(
      "grid",
      "grid-cols-1",
      "sm:grid-cols-2",
      "md:grid-cols-3",
      "gap-7"
    );

    data.forEach(json => {
      const card = document.createElement('div');
      card.classList.add("card");
      card.innerHTML = `
        <div class="p-12 bg-white rounded-xl">
          <div class="text-center">
            <h1 class="text-5xl font-eng mb-4 text-info-content">${json.word}</h1>
            <p class="text-xl mb-3">Pronounciation / Meaning </p>
            <h2 class="text-2xl mb-5 font-semibold">${json.pronunciation ? json.pronunciation : 'Data Not Found!'} / ${json.meaning ? json.meaning : 'Data Not Found!' } </h2>
          </div>
          <ul class="flex items-center justify-between">
            <li>
              <button onclick="openModal(${json.id})" class="bg-[#edf6ff] flex w-[56px] h-[56px] rounded-lg items-center justify-center">
                <i class="fa-solid fa-circle-info"></i>
              </button>
            </li>
            <li>
              <button onclick="speakWord('${json.word}')" class="bg-[#edf6ff] flex w-[56px] h-[56px] rounded-lg items-center justify-center">
                <i class="fa-solid fa-volume-high"></i>
              </button>
            </li>
          </ul>
        </div>
      `;
      
      tabsItem.appendChild(card);
    });
    spinner(false);
  }
  
}

const singleData = (data) =>{
  // console.log(data)
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-box p-8 w-full max-w-[735px] rounded-3xl">
      <div class="border-2 border-[#f1f9ff] p-5 rounded-lg">
        <h1 class="text-3xl font-semibold mb-8 text-info-content"><span class="font-eng">${data.word}</span> (<i class="fa-solid fa-microphone"></i>: ${data.pronunciation} )</h1>
        <div>
          <p class="text-2xl font-semibold">Meaning</p>
          <p class="text-xl mb-8">${data.meaning ? data.meaning : "Data Not Found!"}</p>
        </div>
        <div>
          <p class="text-2xl font-semibold">Example</p>
          <p class="text-xl mb-8">${data.sentence ? data.sentence : "Data Not Found!"}</p>
        </div>
        <div>
          <p class="mb-3 text-2xl font-semibold">সমার্থক শব্দ গুলো</p>
          <ul id="synonyms" class="flex items-center gap-3">
          </ul>
        </div>
      </div>
      <form method="dialog">
        <button class="btn btn-info text-white btn-lg px-8 mt-6">Complete Learning</button>
      </form>
    </div>
  `;
  const synonymsArr = (arr) => {
    const synonymsWrapper = document.getElementById("synonyms");
    if (arr.length === 0) {
      synonymsWrapper.innerHTML = `
        <p class="px-5 py-2 bg-[#edf6ff] border border-[#e1eef8] rounded capitalize -mt-3">No synonyms found!</p>
      `;
    } else{
      return (synonyms = arr.forEach((item) => {
        const synonymsLi = document.createElement("li");
        synonymsLi.innerText = item;
        synonymsLi.className ="px-5 py-2 bg-[#edf6ff] border border-[#e1eef8] rounded capitalize";
        synonymsWrapper.appendChild(synonymsLi);
      }));
    }
    
  };
  synonymsArr(data.synonyms);
}

document.getElementById("searchBtn").addEventListener("click", ()=>{
  const searchInput = document.getElementById("searchInput");
  let searchValue = searchInput.value;
  
  fetch("https://openapi.programming-hero.com/api/words/all").then(resp => resp.json()).then(data => {
    const allWords = data.data;
    const filterData = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
    lessonData(filterData);
  });
  searchInput.value = "";

  const searchDetails = document.getElementById("searchDetails");
  searchDetails.innerHTML = `<span class="font-semibold">Search result of :</span> ${searchValue}`;

})

loadData();