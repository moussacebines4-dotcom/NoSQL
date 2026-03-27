const {prisma} = require("../prisma.js")

const parseStatus = (value)=>{
    if(!value) return undefined
    const allowed = ["TODO", "IN_PROGRESS", "DONE"]
    return allowed.includes(value)?value:undefined

}

exports.listTasks = async(req, res)=>{

    const tasks = await prisma.task.findMany({
        orderBy: {createdAt : "desc"}
    })

    res.json(tasks)
}

exports.getTaskById = async(req, res) =>{

    const {id} = req.params
    const tasks = await prisma.task.findUnique({
        where : {id}
    })
    if(!tasks){
        return res.status(404).json({message: "Tache non trouvée"})
    }
    res.json(tasks)
}

exports.createTasks = async(req, res)=>{
    const {title, description, status} = req.body
    if(!title || typeof title !== "string" || title.trim().length === 0){
        return res.status(400).json({message: " Titre est requis"})
    }
    const parseStatus = parseStatus(status)

    const created = await prisma.task.create({
        data: {
            title: title.trim() , 
            description: typeof description === "string"?description:null,
            status: parseStatus || "TODO"
        }
    })
    res.status(201).json(created)
}

exports.updateTasks = async(req, res)=>{

    const {id} = req.params
    const {title, description, status} = req.body
    const Task = await prisma.task.findUnique({
        where : {id}
    })
    if(!Task) {
        return res.status(404).json({message: "Tache non trouvée"})
    }
    const newStatus = parseStatus(status)
    const updatedTask = await prisma.task.update({
        where: {id},
        data: {
            title,
            description: description===null?null:typeof description==="string"?description:undefined,
            status: newStatus
        }
    })
    res.json(updatedTask)
}

exports.deleteTask = async(req, res)=> {
    const { id } = req.params
    const exists = await prisma.task.findUnique({
        where: {id}
    })
    if (!exists) {
        return res.status(404).json({ message: "Tache non trouvée" })
    }
    await prisma.task.delete({
        where:{id}
    })
    res.status(204).send()
}