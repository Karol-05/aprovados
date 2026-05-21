const alunos = [
    {
        nome: "Karol",
        nota: 8
    },
    {
        nome: "Lucas",
        nota: 5
    },
    {
        nome: "Ana",
        nota: 9
    },
    {
        nome: "Pedro",
        nota: 4
    }
];

function alunosAprovados(listaDeAlunos) {
    return listaDeAlunos.filter(aluno => aluno.nota >= 6);
}

console.log(alunosAprovados(alunos));