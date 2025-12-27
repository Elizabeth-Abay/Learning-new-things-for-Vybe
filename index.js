const neoDriver = require('neo4j-driver');
const dotenv = require('dotenv');
dotenv.config();
const password = process.env.password;

// u use hupd with pool right 
// user , password , host , database
// here u do neo4j.driver('link to connect to it' , neoDriver.auth.basic('user' , 'password'))
// sthg new did uk process.env is an object
// const { variableNames } = process.env

const driver = neoDriver.driver(
    'neo4j://localhost:7687',
    neoDriver.auth.basic('neo4j', password)
)
// by default u can only run a single instance from the neo4j server so this will connect to the active node's instance
// this just tells u how to connect like it doesnt create a way for u to actually connect with the database
// lazy connection ie the actual connection gets created when u execute driver.session() not when u write the configuration



const session = driver.session({
    database: 'neo4j',
    defaultAccessMode: neoDriver.session.READ
})
// this will allow u to actually talk with the database
// session.run(' PUT IN THE CYPHER QL HERE')
// if connection is available then use it else open a new connection


// session vs connection 
// session is logical ie u can have different sessions created for different purposes
// connections are physical
// different sessions can use the same connection
// when creating sessions u specify the database and ur intent - defaultAccessMode : neo4j.session.WRITE


async function hello() {
    try {
        let res = await session.executeRead(
            tx => {
                return tx.run(
                    'MATCH (n) RETURN n'
                )
                // tx.run returns a promise always
                // so u have to say return
            }
        )

        // res is a table that has got column - n  -- res is an object of arrays
        // and rows like the actual nodes
        // res's table rows are returned as array elements
        // rec.get('n') - get the value at column n
        // that is a node so it will have .properties

        // console.log("Recordss " , ress)
        // res is an object
        // it has an attribute called records
        // the value of the records attribute is an array
        // the array is made up of Record objects - not normal javascript objects -- this are neo4j's records ie the rows
        // Record object has attributes : keys , length , _fields , _fieldLookup
        res.records.forEach(
            rec => {
                const node = rec.get('n');
                // n is the column name
                // and when u say get rec.get  - this is a neo4j method to get the value of column n
                console.log(node.properties)
            }
        )


    } catch (err) {
        console.log(err.message);
    } finally {
        await session.close();
        // once u are done with the session u need to close the session

    }


}

hello();

// creating a session for writing something for the


let sessionToWrite = driver.session({
    database: 'neo4j',
    defaultAccessMode: neoDriver.session.WRITE
})

async function writingIntoDataBase() {


    let res = await sessionToWrite.executeWrite(
        tx => {
            tx.run('MERGE (n:Person { name : "Rapunzel" , age : 25}) RETURN n');
        }
    )

    console.log(res)

}

writingIntoDataBase()