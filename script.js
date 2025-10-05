
const faqButtons = document.querySelectorAll('.faq-question');

faqButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    if(answer.style.display === 'block'){
      answer.style.display = 'none';
    } else {
      
      document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      answer.style.display = 'block';
    }
  });
});
