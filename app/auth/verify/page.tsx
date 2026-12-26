import VerifyContent from '@/components/auth/VerifyContent'

interface Props {
  searchParams: Promise<{ email?: string; plan?: string }>
}

export default async function VerifyPage({ searchParams }: Props) {
  const { email, plan } = await searchParams
  return <VerifyContent email={email ?? null} plan={plan} />
}
