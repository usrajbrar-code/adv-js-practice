// Async and await are another popular methods used to consume promises.

// Previously we studied about .then() and .catch() methods to handle the resolve and reject states of the promises. Now we will see async and await

// Function 1 : 
function fetchUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ name: "James", id: 325 });
    }, 3000);
  });
}

// Previous method:

// fetchUserData()
//     .then((data) => {
//         console.log(data)
//     })
//     .catch((err) => {
//         console.log(err)
//     })

// aync and await method Approach:

async function getUserData() {
  try {
    console.log("User Data Fetching ...");
    const userData = await fetchUserData();
    console.log("User Data :", userData);
    console.log("Data Fetched Successfully.");
  } catch (error) {
    console.error("Error ! data Fetching ", error);
  }
}

getUserData();

// Function 2 : 
function fetchPostData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Post Data Fetched");
    }, 2000);
  });
}

function fetchCommentData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Comment Data Fetched");
    }, 4000);
  });
}

async function getBlogData(){
    try {
        console.log("Blog Data Fetching...")
        // const postData = await fetchPostData()
        // const commentData = await fetchCommentData()

        // OR

        const [postData, commentData] = await Promise.all ([fetchPostData(), fetchCommentData()])

        console.log(`Post Data : ${postData}`)
        console.log(`Comment Data : ${commentData}`)
        console.log("Blog Data Fetched Successfully.")
    } catch (error) {
        console.error("Error Data Fetching! ", error)
    }
}

getBlogData()