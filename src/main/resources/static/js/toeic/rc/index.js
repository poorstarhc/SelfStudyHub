const questionGeneratorButton = document.getElementById('questionGeneratorButton');

questionGeneratorButton.addEventListener('click', ()=>{
    console.log('hello');
    callRCQuestionFromGemini();
})

async function callRCQuestionFromGemini(){
    const response = await fetch(`/api/toeic/rc/generate-question/${5}/${500}`);
    console.log('response : ', response)
    const jsonData = await response.json();
    console.log('jsonData : ', jsonData)
}