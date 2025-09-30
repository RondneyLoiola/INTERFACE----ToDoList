import { useEffect, useState } from "react"
import { api } from '../../services/api'
import { Box, BtnDelete, BtnEdit, Container, Content, Header, Input, Modal, OptionModal, Task, TaskName } from "./styles"
import Button from "../../components/Button"

function Home() {
    const [tarefas, setTarefas] = useState([])
    const [novaTarefa, setNovaTarefa] = useState('')
    const [showInput, setShowInput] = useState(false)
    const [editandoId, setEditandoId] = useState(null)
    const [textoEditado, setTextoEditado] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [showOk, setShowOk] = useState(false)

    useEffect(() => {
        carregarTarefas()
    }, [])

    const chamarInput = () => {
        if (showInput) {
            setNovaTarefa('')
        }
        else {
            cancelarEdicao()
        }
        setShowInput(!showInput)
    }

    const show = () => {
        setShowModal(!showModal)
    }

    const toggleMostrarConcluidas = () => {
        setShowOk(!showOk)
        setShowModal(false)
    }

    const tarefasFiltradas = showOk //filtra as tarefas baseado no estado
        ? tarefas.filter(tarefa => tarefa.completed)
        : tarefas

    async function carregarTarefas() {
        try {
            const dados = await api.getTarefas()
            setTarefas(dados)
        } catch (error) {
            console.error('Erro ao carregar tarefas', error)
        }
    }

    async function adicionarTarefa(e) {
        e.preventDefault()

        if (!novaTarefa.trim()) return

        try {
            await api.createTarefa(novaTarefa)
            setNovaTarefa('')
            carregarTarefas()
        } catch (error) {
            console.log('Erro ao criar tarefa', error)
        }
    }

    async function toggleTarefa(id, completed) {
        try {
            await api.updateTarefa(id, undefined, !completed)
            carregarTarefas()
        } catch (error) {
            console.error('Erro ao editar tarefa', error)
        }
    }

    async function deleteTarefa(id) {
        try {
            await api.deleteTarefa(id)
            carregarTarefas()
        } catch (error) {
            console.error('Erro ao deletar tarefa', error)
        }
    }

    // Função para iniciar a edição
    function iniciarEdicao(tarefa) {
        setEditandoId(tarefa.id)
        setTextoEditado(tarefa.name)
    }

    // Função para salvar a edição
    async function salvarEdicao(e, id) {
        e.preventDefault()

        if (!textoEditado.trim()) return

        try {
            await api.updateTarefa(id, textoEditado, undefined)
            setEditandoId(null)
            setTextoEditado('')
            carregarTarefas()
        } catch (error) {
            console.error('Erro ao editar tarefa', error)
        }
    }

    // Função para cancelar a edição
    function cancelarEdicao() {
        setEditandoId(null)
        setTextoEditado('')
    }

    return (
        <Container>
            <Content>
                <Header>
                    <span onClick={show}>
                        <i className=
                            {showModal ? "fa-solid fa-xmark" : 'fa-solid fa-bars'}>
                        </i>
                    </span>
                    <p>Todo List</p>
                </Header>
                <Box>
                    {
                        showModal && (
                            <Modal $isOpen={true}>
                                <OptionModal onClick={toggleMostrarConcluidas}>{showOk ? 'Ver Tarefas Pendentes' : 'Ver Tarefas Concluídas'}</OptionModal>
                            </Modal>
                        )
                    }

                    {
                        !showInput && tarefasFiltradas.length === 0 && (
                            <p style={{
                                padding: '10px', background: '#f0f0f0', borderRadius: '5px', marginBottom: '10px'}}>
                                {showOk
                                    ? 'Nenhuma tarefa foi concluída'
                                    : 'Sem tarefas no momento'}
                            </p>
                        )
                    }

                    {
                        !showInput && (
                            tarefasFiltradas.map((tarefa) => (
                                <Task key={tarefa.id}>
                                    {/* Se está editando esta tarefa, mostra o input */}
                                    {editandoId === tarefa.id ? (
                                        <form onSubmit={(e) => salvarEdicao(e, tarefa.id)}>
                                            <Input
                                                type="text"
                                                value={textoEditado}
                                                onChange={(e) => setTextoEditado(e.target.value)}
                                                placeholder="Edite a tarefa..."
                                                autoFocus
                                            />
                                            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                                                <Button type="submit">Salvar</Button>
                                                <Button type="button" onClick={cancelarEdicao}>Cancelar</Button>
                                            </div>
                                        </form>
                                    ) : (
                                        // Se não está editando, mostra a tarefa normal
                                        <div className="divTask">
                                            <div className="divInput">
                                                <input
                                                    type="checkbox"
                                                    checked={tarefa.completed}
                                                    onChange={() => toggleTarefa(tarefa.id, tarefa.completed)} />
                                                <TaskName $editTask={tarefa.completed}>{tarefa.name}</TaskName>
                                            </div>
                                            <div className="div-btn">
                                                <BtnEdit $editTask={tarefa.completed} onClick={() => iniciarEdicao(tarefa)}>
                                                    <i className="fa-solid fa-pen"></i>
                                                </BtnEdit>
                                                <BtnDelete onClick={() => deleteTarefa(tarefa.id)}>
                                                    <i className="fa-solid fa-trash"></i>
                                                </BtnDelete>
                                            </div>
                                        </div>
                                    )}
                                </Task>
                            ))
                        )
                    }

                    {
                        showInput && (
                            <form onSubmit={adicionarTarefa}>
                                <Input
                                    type="text"
                                    value={novaTarefa}
                                    onChange={(e) => setNovaTarefa(e.target.value)}
                                    placeholder="Adicione uma nova tarefa..."
                                />
                                <Button type="submit">Adicionar</Button>
                            </form>
                        )
                    }

                    <Button $isActive={showOk} onClick={chamarInput}>{showInput ? 'Cancelar' : 'Nova Tarefa'}</Button>
                </Box>
            </Content>
        </Container>
    )
}

export default Home