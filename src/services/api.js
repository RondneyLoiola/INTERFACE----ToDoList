const API_URL = 'http://localhost:3002';

export const api = {
    async getTarefas(){
        const response = await fetch(`${API_URL}/tarefas`)
        return response.json()
    },

    async createTarefa(name, completed = false){
        const response = await fetch(`${API_URL}/tarefas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({name, completed})
        })

        return response.json()
    },

    async updateTarefa(id, name, completed) {
        const response = await fetch(`${API_URL}/tarefas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({name, completed})
        })

        return response.json()
    },

    async deleteTarefa(id){
        const response = await fetch(`${API_URL}/tarefas/${id}`, {
            method: 'DELETE'
        })

        return response.json()
    }
}