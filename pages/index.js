import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>[Hi I'm Joshua Figueroa, I'm excited to learn Nextjs and more. My hobbies are playing badminton, playing farm games, 
          and watching movies. My favorite music is more about country music, my favorite food is caldereta, 
          and I see myself in 5 years being a IT Expert and see my friends success in life.]</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}