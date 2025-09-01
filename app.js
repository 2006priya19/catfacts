async function apicall(){
    let data= await fetch("https://meowfacts.herokuapp.com/");
    let finaldata=await data.json();
    let finalresult=finaldata.data[0]
    document.getElementById('facts').innerText=finalresult;
}