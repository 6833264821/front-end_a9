import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import DateReserve from '@/components/DateReserve';
import getUserProfile from '@/libs/getUserProfile';

export default async function BookingPage() {
  const session = await getServerSession(authOptions);
  const profile = session?.user?.token ? await getUserProfile(session.user.token) : null;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-semibold text-slate-800">Venue Booking</h1>

      {profile?.data ? (
        <section className="mt-4 rounded-lg border border-stone-300 bg-stone-50 p-4 text-sm text-slate-800">
          <p><span className="font-semibold">Name:</span> {profile.data.name}</p>
          <p><span className="font-semibold">Email:</span> {profile.data.email}</p>
          <p><span className="font-semibold">Tel:</span> {profile.data.tel}</p>
          <p>
            <span className="font-semibold">Member Since:</span>{" "}
            {new Date(profile.data.createdAt).toLocaleDateString()}
          </p>
        </section>
      ) : null}

      <form className="mt-6 flex flex-col gap-4">
        <TextField name="Name-Lastname" label="Name-Lastname" variant="standard" />
        <TextField name="Contact-Number" label="Contact-Number" variant="standard" />

        <FormControl variant="standard" sx={{ minWidth: 240 }}>
          <InputLabel id="venue-label">Venue</InputLabel>
          <Select id="venue" labelId="venue-label" defaultValue="">
            <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
            <MenuItem value="Spark">Spark Space</MenuItem>
            <MenuItem value="GrandTable">The Grand Table</MenuItem>
          </Select>
        </FormControl>

        <DateReserve />

        <Button name="Book Venue" variant="contained">
          Book Venue
        </Button>
      </form>
    </main>
  );
}
