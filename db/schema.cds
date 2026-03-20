namespace myupload.media;
using { cuid, managed } from '@sap/cds/common';

entity Files : cuid, managed {

    filename  : String;
    mediaType : String;
    size      : Integer;
    url       : String;

    content   : LargeBinary
        @Core.MediaType: mediaType
        @Core.ContentDisposition.Filename: filename
        @Core.ContentDisposition.Type: 'inline';
}