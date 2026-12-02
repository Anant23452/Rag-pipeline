export async function buildContext(retriveChunks){
    const{filepath,chunk,paraIndex}=retriveChunks.payload;
    const context = retriveChunks.map((chunk,index)=>{
        return   `File:${filepath} - ParaIndex:${paraIndex} - '${chunk}'`
          
        
    });
    return context.join("\n\n")


}