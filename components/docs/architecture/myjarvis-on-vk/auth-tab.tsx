"use client";

import { ArrowRight } from "lucide-react";
import { authFlow } from "./data";

export default function AuthTab() {
  return (
    <div className="space-y-6">
      {/* Auth Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Supabase Auth Flow</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Frontend handles auth with Supabase, backend validates JWT tokens.
        </p>
        <div className="flex items-center justify-center gap-3">
          {authFlow.map((step, i) => (
            <div key={step.step} className="flex items-center gap-3">
              <div
                className="bg-[#252525] rounded-lg p-3 text-center w-32"
                style={{ borderTop: `2px solid ${step.color}` }}
              >
                <div className="text-xs font-bold mb-1" style={{ color: step.color }}>
                  {step.step}. {step.title}
                </div>
                <div className="text-xs text-[#6e7681]">{step.detail}</div>
              </div>
              {i < authFlow.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
            </div>
          ))}
        </div>
      </section>

      {/* Frontend Auth Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Frontend Implementation</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// hooks/useAuth.ts
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user ?? null)
    );

    return () => subscription.unsubscribe();
  }, []);

  return { user, signIn, signOut };
}`}
          </pre>
        </div>
      </section>

      {/* Backend Middleware */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Backend JWT Middleware</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Rust middleware to validate Supabase JWT
pub async fn require_supabase_auth<B>(
    State(config): State<AppConfig>,
    TypedHeader(auth): TypedHeader<Authorization<Bearer>>,
    mut request: Request<B>,
    next: Next<B>,
) -> Result<Response, ApiError> {
    // Validate JWT with Supabase's public key
    let claims = validate_supabase_jwt(auth.token(), &config.jwt_secret)?;

    // Get or create user in our database
    let user = get_or_create_user(&claims.sub, &claims.email).await?;

    // Add user to request extensions
    request.extensions_mut().insert(user);

    Ok(next.run(request).await)
}`}
          </pre>
        </div>
      </section>

      {/* User-Scoped Routes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">User-Scoped Route Pattern</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
            <h3 className="text-sm text-[#f85149] mb-3">Before (VK - single user)</h3>
            <pre className="text-xs text-[#8b949e] font-mono">
{`pub async fn get_projects() {
  let projects = Project::find_all(pool)
    .await?;
  Ok(projects)
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h3 className="text-sm text-[#3fb950] mb-3">After (Jarvis - multi-tenant)</h3>
            <pre className="text-xs text-[#8b949e] font-mono">
{`pub async fn get_projects(
  Extension(user): Extension<User>,
) {
  let projects = Project::find_by_user_id(
    pool, user.id
  ).await?;
  Ok(projects)
}`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
