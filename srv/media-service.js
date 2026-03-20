
module.exports = async function ()  {

    this.before('CREATE', 'Files', req => {
        console.log('create called');
        console.log(JSON.stringify(req.data));
        req.data.url = `/odata/v4/attachments/Files(${req.data.ID})/content`
    })

    this.before('READ', 'Files', req => {
        console.log('content-Type', req.headers['content-type']);

    })
}