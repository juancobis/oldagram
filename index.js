const posts = [
  {
    name: 'Vincent van Gogh',
    username: 'vincey1853',
    location: 'Zundert, Netherlands',
    avatar: 'images/avatar-vangogh.jpg',
    post: 'images/post-vangogh.jpg',
    comment: 'just took a few mushrooms lol',
    likes: 21,
  },
  {
    name: 'Gustave Courbet',
    username: 'gus1819',
    location: 'Ornans, France',
    avatar: 'images/avatar-courbet.jpg',
    post: 'images/post-courbet.jpg',
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: 'Joseph Ducreux',
    username: 'jd1735',
    location: 'Paris, France',
    avatar: 'images/avatar-ducreux.jpg',
    post: 'images/post-ducreux.jpg',
    comment:
      'gm friends! which coin are YOU stacking up today?? post below and WAGMI!',
    likes: 152,
  },
]

const mainContainer = document.querySelector('main > .container')
posts.forEach((post) => {
  const article = document.createElement('article')
  article.innerHTML = `
        <div class="post__section post__user-info">
            <img
                class="post__user-avatar"
                src="${post.avatar}"
            />
            <div>
                <p class="post__fullname">${post.name}</p>
                <p>${post.location}</p>
            </div>
        </div>
        <img
            class="post__image"
            src="${post.post}"
        />
        <div class="post__section post__other-info">
            <ul class="post__actions">
                <li>
                    <img
                        class="post__icon post__icon-heart"
                        src="images/icon-heart.png"
                        alt="Like."
                    />
                </li>
                <li>
                    <img
                        class="post__icon"
                        src="images/icon-comment.png"
                        alt="Comment."
                    />
                </li>
                <li>
                    <img
                        class="post__icon"
                        src="images/icon-dm.png"
                        alt="Direct message."
                    />
                </li>
            </ul>
            <p class="post__likes"><span class="post__likes-num">${post.likes}</span> likes</p>
            <p><span class="post__username">${post.username}</span> ${post.comment}</p>
        </div>
    `

  article.classList.add('post')
  mainContainer.append(article)
})

const increaseLikes = (event, targetClass) => {
    const post = event.target.closest('.post')
    const postLikes = post.querySelector('.post__likes-num')
    postLikes.textContent++
}

mainContainer.addEventListener('dblclick', (e) => {
  if (e.target.matches('.post__image')) increaseLikes(e)
})
mainContainer.addEventListener('click', (e) => {
  if (e.target.matches('.post__icon-heart')) increaseLikes(e)
})
