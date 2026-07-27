import Image from "next/image";
import styles from "./page.module.css";
import { EnroleCourse } from "./components/Enrole-course";

export default function Home() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-3 col-md-6 col-sm-12">
        <h2>
          Web design
        </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, neque nihil? Quas sapiente officia sunt ratione necessitatibus, amet saepe deserunt maiores! Labore quisquam quia quaerat! Iusto hic facere ut omnis!
        </p>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
        <EnroleCourse asLink={true}></EnroleCourse>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, neque nihil? Quas sapiente officia sunt ratione necessitatibus, amet saepe deserunt maiores! Labore quisquam quia quaerat! Iusto hic facere ut omnis!
        </p>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
        <h2>
          Web design
        </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, neque nihil? Quas sapiente officia sunt ratione necessitatibus, amet saepe deserunt maiores! Labore quisquam quia quaerat! Iusto hic facere ut omnis!
        </p>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
        <EnroleCourse></EnroleCourse>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, neque nihil? Quas sapiente officia sunt ratione necessitatibus, amet saepe deserunt maiores! Labore quisquam quia quaerat! Iusto hic facere ut omnis!
        </p>
        </div>

      </div>
    </div>
  );
}
