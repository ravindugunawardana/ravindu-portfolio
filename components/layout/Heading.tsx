type Props={

eyebrow?:string;

title:string;

description?:string;

}

export default function Heading({

eyebrow,

title,

description

}:Props){

return(

<div className="max-w-3xl">

{eyebrow&&(

<p className="mb-4 uppercase tracking-[0.25em] text-sm text-blue-500">

{eyebrow}

</p>

)}

<h2 className="text-5xl font-bold tracking-tight">

{title}

</h2>

{description&&(

<p className="mt-6 text-zinc-400 leading-8">

{description}

</p>

)}

</div>

)

}