"use client";

import { motion } from "framer-motion";

type Props = {

title:string;

subtitle:string;

country:string;

years:string;

description:string;

};

export default function CompanyCard({

title,

subtitle,

country,

years,

description,

}:Props){

return(

<motion.div

whileHover={{

y:-8,

}}

transition={{

duration:.25,

}}

className="group rounded-3xl border border-zinc-800 bg-zinc-950 p-8"

>

<div className="flex items-center justify-between">

<div>

<h3 className="text-xl font-semibold">

{title}

</h3>

<p className="mt-1 text-sm text-zinc-500">

{subtitle}

</p>

</div>

<span className="rounded-full border border-zinc-700 px-3 py-1 text-xs">

{country}

</span>

</div>

<p className="mt-6 text-zinc-400 leading-7">

{description}

</p>

<div className="mt-8">

<span className="text-sm text-blue-500">

{years}

</span>

</div>

</motion.div>

)

}