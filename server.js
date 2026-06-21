import http from 'node:http'
import dotenv from 'dotenv'
dotenv.config()

const PORT=process.env.PORT || 3000
async function readBody(req) {
    const chunks = []
    for await (const chunk of req)
        chunks.push(chunk)
    return chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}
}



function send(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
}

/*
res.setHeader('Access-Control-Allow-Origin', '*')
res.setHeader('Access-Control-Allow-Methods',
    'GET, POST, PATCH, DELETE, OPTIONS')
res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    
}*/

const server = http.createServer(async (req, res) => {
    const method = req.method
    const url = req.url
    const body = readBody(req)
    if (method === 'GET' && url === '/todos') {
        // lista todas
        return send(res, 200, { "messagem": "listar tareffas" })
    }
    if (method === 'GET' && url === '/pessoas') {
        // lista todas
        //return send(res, 200, { "messagem": "listar pessoas" })
        return send(res, 200, {
            "messagem": [
                {
                    id: 1,
                    nome: "Ana Silva",
                    idade: 28,
                    email: "ana.silva@email.com",
                    profissao: "Desenvolvedora Frontend",
                    ativo: true
                },
                {
                    id: 2,
                    nome: "Bruno Santos",
                    idade: 34,
                    email: "bruno.santos@email.com",
                    profissao: "Gerente de Projetos",
                    ativo: true
                },
                {
                    id: 3,
                    nome: "Carlos Lima",
                    idade: 22,
                    email: "carlos.lima@email.com",
                    profissao: "Designer UX/UI",
                    ativo: false
                },
                {
                    id: 4,
                    nome: "Daniela Oliveira",
                    idade: 41,
                    email: "daniela.oliveira@email.com",
                    profissao: "Engenheira de Dados",
                    ativo: true
                },
                {
                    id: 5,
                    nome: "Eduardo Souza",
                    idade: 29,
                    email: "eduardo.souza@email.com",
                    profissao: "Analista de Marketing",
                    ativo: false
                }
            ]
        })
    }
    if (method === 'POST' && url === '/todos') {
        // cria nova
    }
    /*
    const toggleMatch = url.match(/^\/todos\/(\d+)\/toggle$/)
    if (method === 'PATCH' && toggleMatch) {
        const id = Number(toggleMatch[1])   // extrai o ID
        // toggle
    }
    const deleteMatch = url.match(/^\/todos\/(\d+)$/)
    if (method === 'DELETE' && deleteMatch) { }

 
    const toggleMatch = url.match(/^\/todos\/(\d+)\/toggle$/)
    if (method === 'PATCH' && toggleMatch) {
        const id = Number(toggleMatch[1])
        // busca o registro atual para saber o valor de done
        const current = await prisma.todo.findUnique({ where: { id } })
        if (!current) return send(res, 404, { error: 'não encontrado' })
        // inverte: true → false, false → true
        const todo = await prisma.todo.update({
            where: { id },
            data: { done: !current.done }
        })
        return send(res, 200, todo)
    }
*/
    //res.writeHead(200)
    //res.end('teste!')
})

server.listen(PORT)