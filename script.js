let input = document.getElementById('task-name')
let addBtn = document.querySelector('.add')
let tasks = document.getElementById('tasks')
let removeBtns = document.querySelectorAll('.remove')

addBtn.addEventListener('click', () => {
	let taskText = document.getElementById('task-name').value
	tasks.innerHTML += `
		<div class="task">
			<p>${taskText}</p>
			<button type="buttone" class="remove"><i class="bi bi-x"></i></button>
		</div>
	`
	input.value = ''
})

tasks.addEventListener("click", function(e) {
    if (e.target.classList.contains("remove")) {
        e.target.parentElement.remove();
    }
		if (e.target.classList.contains("bi-x")) {
        e.target.parentElement.parentElement.remove();
    }
});
