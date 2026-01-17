document.addEventListener('DOMContentLoaded', function(){
    const searchBtn = document.querySelector('#search-btn')
    const usernameInput = document.querySelector('#user-input')
    const statsCont = document.querySelector('.stats-container')
    const easyProgressCircle = document.querySelector('.easy-progress')
    const mediumProgressCircle = document.querySelector('.medium-progress')
    const hardProgressCircle = document.querySelector('.hard-progress')
    const easyLabel = document.querySelector('#easy-label')
    const mediumLabel = document.querySelector('#medium-label')
    const hardLabel = document.querySelector('#hard-label')
    const cardsContainer = document.querySelector('.stats-card')

    // return true or false based on a regex
    function validateUsername(username){
        if(username.trim() === '' ){
            alert('Username should not be empty')
            return false
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert('Invalid Username')
        }
        return isMatching
    }

    async function fetchUserDetails(username){
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`
        try{
            searchBtn.textContent = 'Searching...'
            searchBtn.disabled = true

            const response = await fetch(url)
            if(!response.ok){
                throw new Error("Unable to fetch the User details")
            }
            const data = await response.json()
            console.log(data)
            displayData(data);
        }
        catch(error){
            console.log(error)
            statsCont.innerHTML = '<p>No data fetched</p>'
        }
        finally{
            searchBtn.textContent = 'Search'
            searchBtn.disabled = false
        }
    }

    function displayData(data){
        const easyRatio = (data.easySolved / data.totalEasy) * 100
        const mediumRatio = (data.mediumSolved / data.totalMedium) * 100
        const hardRatio = (data.hardSolved / data.totalHard) * 100

        // Displaying progress circles
        easyProgressCircle.style.setProperty("--progress-degree", `${easyRatio}%`)
        mediumProgressCircle.style.setProperty("--progress-degree", `${mediumRatio}%`)
        hardProgressCircle.style.setProperty("--progress-degree", `${hardRatio}%`)

        // Displaying progress labels
        easyLabel.textContent = `${data.easySolved}/${data.totalEasy}`
        mediumLabel.textContent = `${data.mediumSolved}/${data.totalMedium}`
        hardLabel.textContent = `${data.hardSolved}/${data.totalHard}`

        // displayCards(data)
        const cardsData = [
        {
           label: "Overall Solved",
           value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        }]
        cardsContainer.innerHTML = cardsData.map(
            cardData => 
                `<div class="card">
                    <h4>${cardData.label}:</h4>
                    <p>${cardData.value}</p>
                </div>`
        ).join("")
        
    }

    function displayCards(data){

        const cardsData = [
        {
           label: "Overall Solved",
           value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        },
        {
            label: "Overall Solved",
            value: data.totalSolved
        }]
        cardsContainer.innerHTML = cardsData.map(
            cardData => 
                `<div class="card">
                    <h4>${cardData.label}:</h4>
                    <p>${cardData.value}</p>
                </div>`
        ).join("")
    }

    let username;
    searchBtn.addEventListener('click', function(){
        username = usernameInput.value
        if(validateUsername(username)){
            fetchUserDetails(username)
        }
        
    })


})