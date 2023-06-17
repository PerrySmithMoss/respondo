import supertest from "supertest"
import app from "../server"

describe('GET /', () => { 
    it("should return status 200", async () => {
        const res = await supertest(app).get('/')

        expect(res.statusCode).toEqual(200)
    })
    it("should return json message: 'Yo!'", async () => {
        const res = await supertest(app).get('/')

        expect(res.body).toEqual({message: "Yo!"})
    })
})
