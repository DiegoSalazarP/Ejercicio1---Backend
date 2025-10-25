import express, {Request, Response} from "express"
import dotenv from "dotenv"
import bodyPaser from "body-parser"

dotenv.config()
const app = express()
const PORT = process.env.PORT

// Middlewares
app.use(bodyPaser.json())
app.use(bodyPaser.urlencoded({
    extended : true
}))
app.use(express.static('assets')) // servir archivos estaticos


// Path Parameter
app.get("/ep1/:nombre", (req : Request, resp : Response) => {
    const nombre = req.params.nombre
    resp.send(`Nombre: ${nombre}`)
})

// Query Parameter
app.get("/ep2", (req : Request, resp : Response) => {
    // /ep2?nombre=juler
    const nombre = req.query.nombre
    resp.send(`Nombre: ${nombre}`)
})

app.get("/ep3.1", (req : Request, resp : Response) => {
    resp.send(
        `
        <form action="/ep3.2" method="post">
            <input type="text" name="nom" />
            <button type="submit">Clickeame</button>
        </form>
        `
    )
})

app.post("/ep3.2", (req : Request, resp : Response) => {
    const nombre = req.body.nom
    resp.send(`POST Nombre: ${nombre}`)
})

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`)
})