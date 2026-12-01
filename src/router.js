import express from 'express';
import { getBooksHandler, getBookByIdHandler } from './controllers/books.js';

const router = express.Router();

/**
  * @openapi
  * components:
  *   schemas:
  *     Book:
  *       type: object
  *       properties:
  *         _id:
  *           type: string
  *           description: MongoDB ObjectId
  *           example: 6afdda72d5eb83781469a9ac
  *         id:
  *           type: string
  *           description: The custom book id
  *           example: b1
  *         author:
  *           type: string
  *           example: Maya Rivera
  *         title:
  *           type: string
  *           example: Patterns of Light
  *         publicationDate:
  *           type: string
  *           example: 2021-08-17
 */

/**
  * @openapi
  * /books:
  *   get:
  *     summary: Get all books
  *     tags:
  *       - Books
  *     responses:
  *       200:
  *         description: Books returned successfully
  *         content:
  *           application/json:
  *             schema:
  *               type: array
  *               items:
  *                 $ref: '#/components/schemas/Book'
  *       500:
  *         description: Unable to retrieve books
 */
router.get('/books', getBooksHandler);

/**
  * @openapi
  * /books/{id}:
  *   get:
  *     summary: Get one book by id
  *     tags:
  *       - Books
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         description: The custom book id, such as b1
  *         schema:
  *           type: string
  *     responses:
  *       200:
  *         description: Book returned successfully
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/Book'
  *       404:
  *         description: Book not found
  *       500:
  *         description: Unable to retrieve book
 */
router.get('/books/:id', getBookByIdHandler);

export default router;