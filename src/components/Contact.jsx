import { FaPaperPlane } from "react-icons/fa";
import Swal from 'sweetalert2';

const ContactPage = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append('access_key', '82d10d97-372e-476d-8489-f17f3046508a');

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: 'Success!',
        text: 'Your message was sent successfully!',
        icon: 'success',
      });
      event.target.reset();
    }
  };

  return (
    <section className='flex flex-col px-5 pt-20 pb-5 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] justify-center' id="contact">
      <div className='flex flex-col items-center justify-center'>
        <h1 className='text-white text-6xl pb-2 font-bold text-primary-foreground mb-5 border-[cyan] border-b-2 w-[360px]'>Get in touch</h1>
        <p className='text-white menu1'>If you want to discuss more in detail , please contact me</p>
      </div>
      <div 
      className="flex items-center justify-center px-6 py-8 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364]">
        <form
          onSubmit={onSubmit}
          className="w-full max-w-lg bg-white/10 border-2 border-cyan-300 p-8 rounded-2xl shadow-xl space-y-6"
        >
          <div>
            <label className="block mb-2 text-white font-medium">
              Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full px-4 py-3 rounded-lg border text-white border-gray-300 dark:bg-gray-800 dark:border-gray-700"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-white font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-3 rounded-lg border text-white border-gray-300 dark:bg-gray-800 dark:border-gray-700"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-white font-medium">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              className="w-full px-4 py-3 rounded-lg border text-white border-gray-300 dark:bg-gray-800 dark:border-gray-700"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 md:text-xl flex flex-row items-center justify-center bg-gradient-to-r from-cyan-700 via-cyan-500 to-cyan-700 text-white font-semibold text-lg rounded-lg transition-all shadow-md"
          >
            Send Message<FaPaperPlane className="pl-2" size={24}/>
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;

/*import { useState } from "react";


export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    
  );
}

/*import { useState } from "react";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    return <section className='flex flex-col px-5 py-20 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] justify-center' id="contact">
        <div className='flex flex-col items-center justify-center'>
            <h1 className='text-white text-4xl font-bold text-primary-foreground mb-10 border-[cyan] border-b-2 w-[270px]'>Get in touch</h1>
            <p className='text-white menu'>If you want to discuss more in detail , please contact me</p>
        </div>
        <form className='space-y-5 md:w-2/6 mx-auto mt-10 border-0 p-6 rounded-xl shadow-lg bg-white/10'>
            <div>
                <label className='text-white menu'>Name</label>
                <input
                    type='text'
                    value={form.name}
                    className='w-full p-2 mt-1 border rounded dark:bg-gray-800 dark:border-gray-700'
                    placeholder='Enter your name'
                    onChange={(e) => setForm({...form, name: e.target.value})}/>
            </div>
            <div>
                <label className='text-white menu'>Email</label>
                <input
                    type='email'
                    value={form.email}
                    className='w-full p-2 mt-1 border rounded dark:bg-gray-800 dark:border-gray-700'
                    placeholder='Enter your E-mail address'
                    onChange={(e) => setForm({...form, email: e.target.value})}/>
            </div>
            <div>
                <label className='text-white menu'>Message</label>
                <input
                    type='text'
                    value={form.message}
                    className='w-full h-28 px-2 items-start justify-start mt-1 border rounded dark:bg-gray-800 dark:border-gray-700'
                    placeholder='Message Me....'
                    onChange={(e) => setForm({...form, message: e.target.value})}/>
            </div>
            <button className='mt-4 items-center justify-center bg-cyan-500 hover:bg-cyan-300 text-black button2 mx-5 hover:scale-105 shadow-lg transition-transform duration-300' type='submit'>
                <p className='px-6 py-2 text-primary-foreground font-bold'>Submit</p>
            </button>

        </form>
    </section>
}
*/

/*const config = {
    email: "athishmbalaji@gmail.com",
    phone: "+91 9952258767"
}*/


/*<p className='text-white pb-4 menu'>If you want to discuss more in detail , please contact me</p>
                <p className="py-2 menu" ><span className="font-bold ">Email : </span>{config.email}</p>
                <p className="py-2 menu" ><span className="font-bold ">Phone : </span>{config.phone}</p>
                */