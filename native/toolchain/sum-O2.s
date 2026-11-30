	.file	"optimizer_contract.cpp"
	.text
#APP
	.globl _ZSt21ios_base_library_initv
#NO_APP
	.p2align 4
	.globl	_Z3sumj
	.type	_Z3sumj, @function
_Z3sumj:
.LFB2050:
	.cfi_startproc
	endbr64
	testl	%edi, %edi
	je	.L4
	xorl	%eax, %eax
	xorl	%edx, %edx
	testb	$1, %dil
	je	.L3
	movl	$1, %eax
	cmpl	$1, %edi
	je	.L1
	.p2align 4,,10
	.p2align 3
.L3:
	leal	1(%rdx,%rax,2), %edx
	addl	$2, %eax
	cmpl	%eax, %edi
	jne	.L3
.L1:
	movl	%edx, %eax
	ret
	.p2align 4,,10
	.p2align 3
.L4:
	xorl	%edx, %edx
	movl	%edx, %eax
	ret
	.cfi_endproc
.LFE2050:
	.size	_Z3sumj, .-_Z3sumj
	.section	.rodata.str1.1,"aMS",@progbits,1
.LC0:
	.string	"int main()"
	.section	.rodata.str1.8,"aMS",@progbits,1
	.align 8
.LC1:
	.string	"studio/examples/optimizer_contract.cpp"
	.section	.rodata.str1.1
.LC2:
	.string	"sum(n)==n*(n-1)/2"
.LC3:
	.string	"checked 1001 bounded sums\n"
	.section	.text.startup,"ax",@progbits
	.p2align 4
	.globl	main
	.type	main, @function
main:
.LFB2051:
	.cfi_startproc
	endbr64
	subq	$8, %rsp
	.cfi_def_cfa_offset 16
	movl	$1, %edx
	.p2align 4,,10
	.p2align 3
.L15:
	xorl	%eax, %eax
	xorl	%ecx, %ecx
	testb	$1, %dl
	je	.L13
	movl	$1, %eax
	cmpl	$1, %edx
	je	.L23
	.p2align 4,,10
	.p2align 3
.L13:
	leal	1(%rcx,%rax,2), %ecx
	addl	$2, %eax
	cmpl	%eax, %edx
	jne	.L13
.L23:
	leal	-1(%rdx), %eax
	imull	%edx, %eax
	shrl	%eax
	cmpl	%ecx, %eax
	jne	.L25
	addl	$1, %edx
	cmpl	$1001, %edx
	jne	.L15
	movl	$26, %edx
	leaq	.LC3(%rip), %rsi
	leaq	_ZSt4cout(%rip), %rdi
	call	_ZSt16__ostream_insertIcSt11char_traitsIcEERSt13basic_ostreamIT_T0_ES6_PKS3_l@PLT
	xorl	%eax, %eax
	addq	$8, %rsp
	.cfi_remember_state
	.cfi_def_cfa_offset 8
	ret
.L25:
	.cfi_restore_state
	leaq	.LC0(%rip), %rcx
	movl	$4, %edx
	leaq	.LC1(%rip), %rsi
	leaq	.LC2(%rip), %rdi
	call	__assert_fail@PLT
	.cfi_endproc
.LFE2051:
	.size	main, .-main
	.ident	"GCC: (Ubuntu 13.3.0-6ubuntu2~24.04) 13.3.0"
	.section	.note.GNU-stack,"",@progbits
	.section	.note.gnu.property,"a"
	.align 8
	.long	1f - 0f
	.long	4f - 1f
	.long	5
0:
	.string	"GNU"
1:
	.align 8
	.long	0xc0000002
	.long	3f - 2f
2:
	.long	0x3
3:
	.align 8
4:
