const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client'); // Using Prisma as it's common for rapid scaffolding
const prisma = new PrismaClient();

// Section 3 - Q5: AI-Scaffolded Client Route with Full CRUD (Prisma)

/**
 * @description: GET - All clients
 * @route: /clients
 * @access: Protected (JWT suggested)
 */
router.get('/', async (req, res) => {
    try {
        const clients = await prisma.client.findMany({ include: { campaigns: true } });
        res.status(200).json(clients);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch clients', message: err.message });
    }
});

/**
 * @description: GET - Single client by ID
 * @route: /clients/:id
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const client = await prisma.client.findUnique({ where: { id: parseInt(id) } });
        if (!client) return res.status(404).json({ error: 'Client not found' });
        res.status(200).json(client);
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

/**
 * @description: POST - Create new client
 * @route: /clients
 */
router.post('/', async (req, res) => {
    try {
        const { name, industry, website } = req.body;
        if (!name) return res.status(400).json({ error: 'Name is required' });
        
        const newClient = await prisma.client.create({
            data: { name, industry, website }
        });
        res.status(201).json(newClient);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create client' });
    }
});

/**
 * @description: PUT - Update existing client
 * @route: /clients/:id
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, industry, website } = req.body;
        
        const updatedClient = await prisma.client.update({
            where: { id: parseInt(id) },
            data: { name, industry, website }
        });
        res.status(200).json(updatedClient);
    } catch (err) {
        res.status(500).json({ error: 'Update failed' });
    }
});

/**
 * @description: DELETE - Client (Soft delete)
 * @route: /clients/:id
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.client.update({
            where: { id: parseInt(id) },
            data: { deleted_at: new Date() }
        });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Soft delete failed' });
    }
});

module.exports = router;
