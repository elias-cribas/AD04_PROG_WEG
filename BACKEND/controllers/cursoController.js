const Curso = require('../models/Curso')

exports.getCursos = async (req, res) => {
    try {
        const cursos = await Curso.getAll()
        res.json(cursos)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

exports.getCurso = async (req, res) => {
    const id = req.params.id
    try {
        const curso = await Curso.getById(id)
        console.log(curso)
        res.json(curso)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.insereCurso = async (req, res) => {
    try{
        const {nome, sigla, descricao, id_coordenador } = req.body
        const curso = await Curso.insert({
            nome,
            sigla,
            descricao,
            id_coordenador
        })
        res.status(201).json(curso)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.updateCurso = async (req, res) => {
    const id = req.params.id
    try{
        const { nome, sigla, descricao, id_coordenador } = req.body
        const curso = await Curso.update(id, nome, sigla, descricao, id_coordenador)
        console.log(curso)
        res.json(curso)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.deleteCurso = async (req, res) => {
    const id = req.params.id
    try{
        const curso = await Curso.delete(id)
        res.json({message: 'Curso excluído com sucesso', id})
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
