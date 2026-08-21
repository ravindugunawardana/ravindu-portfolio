type Props={

children:React.ReactNode;

className?:string;

}

export default function Section({

children,

className

}:Props){

return(

<section

className={`

py-28

md:py-36

${className}

`}

>

{children}

</section>

)

}