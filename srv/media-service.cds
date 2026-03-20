using { myupload.media as db } from '../db/schema';

service attachments {
    
    entity Files as projection on db.Files;
    

}


