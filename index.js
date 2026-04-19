console.log('cons')
const loadButton = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(resp => resp.json())
        .then(data => displayButton(data.data))
}

const displayButton = (buttons) => {
    // console.log(buttons)
    const lessonBtn = document.getElementById('lesson-btn')
    lessonBtn.innerHTML = ''
    for (const btn of buttons) {
        const lessonButton = document.createElement('button')
        lessonButton.className = "lesson-btns border border-[#422AD5] rounded-sm py-2 px-4 font-bold text-[14px] text-[#422AD5]"
        lessonButton.innerHTML = `
    Lesson - ${btn.level_no}
    `
        lessonButton.addEventListener('click', () => {
            allLesson(btn.level_no)

            const btns = document.querySelectorAll('.lesson-btns')
            for (const singleButton of btns) {
                singleButton.classList.remove('bg-[#422AD5]', 'text-white')
                singleButton.classList.add('text-[#422AD5]')
            }
            lessonButton.classList.add('bg-[#422AD5]', 'text-white')
            const card = document.getElementById('card')
            card.style.display = 'none'
        })
        lessonBtn.appendChild(lessonButton)
    }

}
const allLesson = (id) => {
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
        .then(res => res.json())
        .then(data => disPlayLesson(data.data))
}
const disPlayLesson = (lessons) => {
    // console.log(lessons)
    const lessonContainer = document.getElementById('lesson-container')
    lessonContainer.innerHTML = ''
    if (lessons.length === 0) {
        lessonContainer.innerHTML = `
        <div class="col-span-3 flex justify-center items-center min-h-[300px]">
            <div class="bg-white shadow-lg rounded-xl p-10 text-center border w-[700px]">
                <h2 class="text-2xl font-bold text-gray-700 mb-2">
                    😢 No Data Found
                </h2>
                <p class="text-gray-500">
                    This lesson has no words available.
                </p>
            </div>
        </div>
    `
        return
    }
    for (const lesson of lessons) {
        const div = document.createElement('div')
        div.className = "bg-[#FFFFFF] py-20 px-5 text-center rounded-xl shadow-md"
        div.innerHTML = `
                                <h1 class="font-bold text-[24px]">
                            ${lesson.word}
                        </h1>
                        <p class="font-semibold text-[18px]">
                            Meaning/Pronunciation
                        </p>
                        <h2 class="font-bold text-[18px]">
                            ${lesson.meaning} / ${lesson.pronunciation}
                        </h2>
                        <div class="flex items-center justify-between">
                        <div class="info bg-gray-300 px-3 py-2 text-center rounded-sm">
                        <i class="fa-solid fa-circle-info"></i>
                        </div>
                        <div class="bg-gray-300 px-3 py-2 text-center rounded-sm">
                        <i class="fa-solid fa-volume-high"></i>
                        </div>
                        
                        
                        </div>
        `
        const infoBtn = div.querySelector('.info')
        infoBtn.addEventListener('click', () => {
            loadWord(lesson.id)
        })
        lessonContainer.appendChild(div)
    }
}


const loadWord = (id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => displayWord(data.data))
}
const displayWord = (singleWords) => {
    const modalContent = document.getElementById('modal-content')
    modalContent.innerHTML = `
                                <form method="dialog">
                        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    <h1 class="font-bold text-[20px]">
                        ${singleWords.word}
                    </h1>
                    <p class="font-bold">
                        Meaning
                    </p>
                    <p>
                        ${singleWords.meaning}
                    </p>
                    <h3 class="font-bold text-[18px]">
                        Example
                    </h3>
                    <p>
                        ${singleWords.sentence}
                    </p>
                    <h4 class="font-bold">
                        সমার্থক শব্দ গুলো
                    </h4>
<div class="flex items-center gap-2">
    ${singleWords.synonyms?.map(s =>
        `<span class="bg-sky-400 px-4 py-1 rounded-md my-2">${s}</span>`
    ).join('')
        }
</div>
    <button class=" bg-[#422AD5] rounded-sm py-2 px-4 font-bold text-[14px] text-white">
        Complete Learning
    </button>
            `
    document.getElementById('my_modal_3').showModal()

}
loadButton()

const plusButton = document.querySelectorAll('.plus-icon')
for (const plus of plusButton) {
    plus.addEventListener('click', () => {
        plus.style.display = 'none'
        const parent = plus.closest('.bg-gray-300')

        const minus = parent.querySelector('.minus-icon')
        const paragraph = parent.querySelector('.paragraph')
        minus.style.display = 'block'
        paragraph.style.display = 'block'
    })
}
const minusButton = document.querySelectorAll('.minus-icon')
for (const minus of minusButton) {
    minus.addEventListener('click', () => {
        minus.style.display = 'none'
        const parent = minus.closest('.bg-gray-300')

        const plus = parent.querySelector('.plus-icon')
        const paragraph = parent.querySelector('.paragraph')
        plus.style.display = 'block'
        paragraph.style.display = 'none'
    })
}
// lesson - btn border border - [#422AD5] rounded - sm py - 2 px - 4 font - bold text - [14px] text - [#422AD5]