const button = document.querySelector('button')
const input = document.querySelector('textarea')
const div = document.querySelector('div')

button.addEventListener('click', () => {
    fetch('http://localhost:8080/api/analyze', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            question: input.value,
            user: { userId: 1 }
        })
    }).then(res => {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  function readChunk() {
    return reader.read().then(({ done, value }) => {
      if (done) {
        return;
      }
      div.textContent += decoder.decode(value, { stream: true });
      return readChunk();
    });
  }

  return readChunk();
})
.catch(err => console.error(err));
})