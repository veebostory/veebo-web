import Head from 'next/head'
import React from 'react'

const Content = () => {
    return (
        <section className='w-full h-full'>
            <div className='h-full w-full max-w-7xl mx-auto p-4 md:p-0'>
                <h1 className='text-2xl md:text-3xl font-semibold text-[#710A85] uppercase text-center my-10'>Community Content and Guidelines</h1>
                <div className='space-y-3 my-4'>
                    <p className='text-md md:text-lg text-black'>
                        {`Veebo Story, we celebrate stories as an essential part of what makes us human. We believe that stories give us the freedom to dream, invent, and create. We recognize that through reading and writing, we gain opportunities to ask important questions, to learn empathy and gain understanding of others, to explore tough topics in safe ways, to express our deepest emotions, and to inspire others.`}
                    </p>
                    <p className='text-md md:text-lg text-black'>{`However, though we offer creation tools and a public library to writers and readers around the world, we do not believe that anyone’s story, comment on a story, or behavior as part of the Veebo Story community should make someone else feel unwelcome on the site. We also believe it is important (and the law!) to protect the privacy of young writers, even while they are creatively expressing themselves. Therefore, to keep Veebo Story friendly for all ages,`}</p>
                    <p className='text-md md:text-lg text-black'>{`we do not allow public stories or comments that:`}</p>
                    <ol className='list-disc ml-10'>
                        <li className='text-md md:text-lg text-black'>{`Contain or request personally identifying information; `}</li>
                        <li className='text-md md:text-lg text-black'>{`Use of copyrighted ideas, characters, or intellectual property that belong to another person or company (e.g. fan fiction, song lyrics, movie characters) as your own or as part of your own creation;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Contain explicit or provocative content for the sake of shock value or that are gratuitous in nature, including overly-detailed or mature portrayals of violence (to people or animals) or use of language (e.g. cursing), physical/romantic relationships, self-harm, or substance abuse;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Promote hate speech, discrimination, or intolerance;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Over-emphasize personal agendas, or specific moral codes or belief systems;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Are designed to bully, threaten, harass, demean, or attack specific users or groups;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Contain fictionalized portrayals of real people (like classmates, celebrities, or famous/historical figures).`}</li>
                        <li className='text-md md:text-lg text-black'>{`Include advertisements, links to outside websites, or SPAM;`}</li>
                        <li className='text-md md:text-lg text-black'>{`Are disruptive, repetitive, or nonsensical.`}</li>
                        <li className='text-md md:text-lg text-black'>{`Are intended as class assignments or schoolwork (these should be done from an Educational School account on Veebo Story Studio).`}</li>
                    </ol>
                    <p className='text-md md:text-lg text-black'>{`By your participation on the site you agree that your creations and comments will follow these guidelines so that Veebo Story remains welcoming and safe for users of all ages. If your work doesn’t follow these guidelines, our moderators may ask you to revise your work before it can be read by others or added to Veebo Story’s public library. We reserve the right to delete any comments or stories that do not comply with our guidelines.`}</p>
                    <p className='text-md md:text-lg text-black'>{`Please remember, one Individual account per person and/or one Educational School account per school.`}</p>
                    <p className='text-md md:text-lg text-black'>{`For more information, check “Understanding Our Guidelines” in our Help section.`}</p>
                </div>
            </div>
        </section>
    )
}

export default Content