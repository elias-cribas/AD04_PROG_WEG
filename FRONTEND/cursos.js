document.addEventListener('DOMContentLoaded', function () {
    let cursos = []
    let professores = []
    let currentCursoId = null

    function renderProfessoresDropdown(selectedValue = '') {
        const select = document.getElementById('codigocoordenador')
        select.innerHTML = '<option value="">Selecione um professor</option>'

        professores.forEach((professor) => {
            const option = document.createElement('option')
            option.value = professor.codigo
            option.textContent = professor.nomeprofessor
            if (String(professor.codigo) === String(selectedValue)) {
                option.selected = true
            }
            select.appendChild(option)
        })
    }

    function loadProfessores() {
        return fetch('http://localhost:3000/professores')
            .then(response => response.json())
            .then(lista => {
                professores = lista
                renderProfessoresDropdown()
            })
    }

    function renderCursos() {
        const tbody = document.querySelector('#cursosTable tbody');
        tbody.innerHTML = '';

        fetch('http://localhost:3000/cursos')
            .then(response => response.json())
            .then(cursosIFC => {
                cursos = cursosIFC
                console.log(cursosIFC)
                cursosIFC.forEach((curso, index) => {
                    const coordenador = professores.find(professor => String(professor.codigo) === String(curso.codigocoordenador))
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${curso.nomecurso}</td>
                        <td>${curso.siglacurso}</td>
                        <td>${curso.descricaocurso}</td>
                        <td>${coordenador ? coordenador.nomeprofessor : curso.codigocoordenador}</td>
                        <td>
                            <button onclick="editCurso(${curso.codigo})">Editar</button>
                            <button onclick="deleteCurso(${curso.codigo})">Excluir</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                })
            })

        window.editCurso = editCurso
        window.deleteCurso = deleteCurso
    }

    function editCurso(codigo) {
        const curso = cursos.find(c => c.codigo === codigo)
        document.getElementById('codigo').value = curso.codigo
        document.getElementById('nomecurso').value = curso.nomecurso
        document.getElementById('siglacurso').value = curso.siglacurso
        document.getElementById('descricaocurso').value = curso.descricaocurso
        renderProfessoresDropdown(curso.codigocoordenador)
        currentCursoId = codigo
        openModal('cursoModal')
    }

    function addCurso(codigo, nomecurso, siglacurso, descricaocurso, codigocoordenador) {
        //cursos.push({codigo, nomeCurso, semestres, coordenador})

        let curso = { codigo, nome: nomecurso, sigla: siglacurso, descricao: descricaocurso, id_coordenador: codigocoordenador }
        console.log(curso)

        fetch('http://localhost:3000/cursos',
            {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(curso)
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados)
            })
    }
    function updateCurso(codigo, nomecurso, siglacurso, descricaocurso, codigocoordenador) {
        let curso = { codigo, nome: nomecurso, sigla: siglacurso, descricao: descricaocurso, id_coordenador: codigocoordenador }

        // put
        fetch("http://localhost:3000/cursos/" + codigo,
            {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(curso)
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados)
                renderCursos()
            })
    }

    function deleteCurso(codigo) {
        if (confirm('Tem certeza que deseja excluir esse curso?')) {
            //cursos.splice(codigo, 1)
            fetch("http://localhost:3000/cursos/" + codigo, {
                method: 'DELETE',
                headers: { "Content-Type": "application/json" },
            })
                .then(response => response.json())
                .then(dados => {
                    console.log(dados)
                    renderCursos()
                })
            renderCursos()
        }
    }

    function openModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    function closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    const btAddCurso = document.getElementById("addCurso")
    btAddCurso.addEventListener('click', function () {
        currentCursoId = null;
        document.getElementById('cursoForm').reset();
        renderProfessoresDropdown()
        openModal('cursoModal');
    })

    document.querySelectorAll('.close').forEach(function (closeBtn) {
        closeBtn.addEventListener('click', function () {
            closeModal(this.closest('.modal').id)
        })
    })

    document.getElementById('cursoForm').addEventListener('submit', function (e) {
        e.preventDefault()
        const codigo = document.getElementById('codigo').value
        const nomecurso = document.getElementById('nomecurso').value
        const siglacurso = document.getElementById('siglacurso').value
        const descricaocurso = document.getElementById('descricaocurso').value
        const codigocoordenador = document.getElementById('codigocoordenador').value

        if (currentCursoId !== null) {
            updateCurso(codigo, nomecurso, siglacurso, descricaocurso, codigocoordenador)
        } else {
            addCurso(codigo, nomecurso, siglacurso, descricaocurso, codigocoordenador)
        }
        closeModal('cursoModal')
        renderCursos()
    })

    loadProfessores().then(renderCursos)
})
