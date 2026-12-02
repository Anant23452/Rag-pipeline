
export function buildContext(retriveChunks) {

    const context = retriveChunks.map((item) => {

        const { filepath, chunk, paraIndex } = item.payload;

        return `
Source: ${filepath}
Paragraph: ${paraIndex}
Content: ${chunk}
        `;

    }).join("\n\n");

    return context;
}
