document.addEventListener('DOMContentLoaded', function () {
    function renderProfessores() {
        const tbody = document.querySelector('#professoresTable tbody');
        tbody.innerHTML = '';

        fetch('http://localhost:3000/professores')
            .then(response => response.json())
            .then(profs => {
                professores = profs
                console.log(profs)
                profs.forEach((professor, index) => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${professor.codigo}</td>
                        <td>${professor.nomeprofessor}</td>
                        <td>${professor.emailprofessor}</td>
                        <td>
                            <button onclick="editProfessor(${professor.codigo})">Editar</button>
                            <button onclick="deleteProfessor(${professor.codigo})">Excluir</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                })
            })

        window.editProfessor = editProfessor
        window.deleteProfessor = deleteProfessor
    }

    function editProfessor(codigo) {
        const professor = professores.find(p => p.codigo === codigo)
        document.getElementById('codigo').value = professor.codigo
        document.getElementById('nomeprofessor').value = professor.nomeprofessor
        document.getElementById('emailprofessor').value = professor.emailprofessor
        currentProfessorId = codigo
        openModal('professorModal')
    }

    function addProfessor(codigo, nomeprofessor, emailprofessor) {
        //professores.push({codigo, nomeprofessor, email, sala})

        let professor = { codigo, nome: nomeprofessor, email: emailprofessor }
        console.log(professor)

        fetch('http://localhost:3000/professores',
            {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(professor)
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados)
            })
    }

    function updateProfessor(codigo, nomeprofessor, emailprofessor) {
        let professor = { codigo, nome: nomeprofessor, email:emailprofessor }

        // put
        fetch("http://localhost:3000/professores/" + codigo,
            {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(professor)
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados)
                renderProfessores()
            })
    }

    function deleteProfessor(codigo) {
        if (confirm('Tem certeza que deseja excluir esse professor?')) {
            //professores.splice(index, 1)
            fetch("http://localhost:3000/professores/"+codigo,{
                method: 'DELETE',
                headers: { "Content-Type": "application/json" },
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados)
                renderProfessores()
            })
            //renderProfessores()
        }
    }

    function openModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    function closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    const btAddProfessor = document.getElementById("addProfessor")
    btAddProfessor.addEventListener('click', function () {
        currentProfessorId = null;
        document.getElementById('professorForm').reset();
        openModal('professorModal');
    })

    document.querySelectorAll('.close').forEach(function (closeBtn) {
        closeBtn.addEventListener('click', function () {
            closeModal(this.closest('.modal').id)
        })
    })

    document.getElementById('professorForm').addEventListener('submit', function (e) {
        e.preventDefault()
        const codigo = document.getElementById('codigo').value
        const nomeprofessor = document.getElementById('nomeprofessor').value
        const emailprofessor = document.getElementById('emailprofessor').value
        if (currentProfessorId !== null) {
            updateProfessor(codigo, nomeprofessor, emailprofessor)
        } else {
            addProfessor(codigo, nomeprofessor, emailprofessor)
        }
        closeModal('professorModal')
        renderProfessores()
    })

    renderProfessores()
})
