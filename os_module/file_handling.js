const fs=require('fs');
const file='sample.txt';
fs.readFile(file,(err,data)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log(data);

    }   
    
});

fs.writeFile(file,'This is a sample text file.',(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log('File written successfully.');
    }
});
fs.appendFile(file,'\nAppending some data to the file',(err)=>{
    if(err){
        console.log(err);   
    }else{
        console.log('Data appended successfully.');
    }
});
fs.unlink(file,(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log('File deleted successfully.');
    }
});